'use client';

import { useEffect, useState } from 'react';
import { KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/form-controls';

export function SecurityEditor({ adminEmail }: { adminEmail: string }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  const [mfaFactors, setMfaFactors] = useState<Array<{ id: string; status: string }>>([]);
  const [enrolling, setEnrolling] = useState(false);
  const [qrSvg, setQrSvg] = useState<string | null>(null);
  const [factorId, setFactorId] = useState<string | null>(null);
  const [totpCode, setTotpCode] = useState('');

  useEffect(() => {
    const loadFactors = async () => {
      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { data } = await supabase.auth.mfa.listFactors();
      if (data?.totp) {
        setMfaFactors(data.totp.map((f) => ({ id: f.id, status: f.status })));
      }
    };
    loadFactors();
  }, []);

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 10) {
      toast.error('Password must be at least 10 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setSavingPw(true);
    try {
      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        toast.error(error.message);
        return;
      }
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Password changed successfully');
    } finally {
      setSavingPw(false);
    }
  };

  const startMfaEnroll = async () => {
    setEnrolling(true);
    try {
      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { data, error } = await supabase.auth.mfa.enroll({ factorType: 'totp' });
      if (error || !data) {
        toast.error(error?.message || 'Unable to start MFA enrollment');
        return;
      }
      setFactorId(data.id);
      setQrSvg(data.totp.qr_code);
    } finally {
      setEnrolling(false);
    }
  };

  const verifyMfaEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!factorId || !totpCode) return;
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { data: challenge, error: chalErr } = await supabase.auth.mfa.challenge({ factorId });
    if (chalErr || !challenge) {
      toast.error(chalErr?.message || 'Challenge failed');
      return;
    }
    const { error: verErr } = await supabase.auth.mfa.verify({
      factorId,
      challengeId: challenge.id,
      code: totpCode.trim(),
    });
    if (verErr) {
      toast.error(verErr.message);
      return;
    }
    toast.success('Two-factor authentication enabled');
    setQrSvg(null);
    setTotpCode('');
    setMfaFactors([...mfaFactors, { id: factorId, status: 'verified' }]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Security &amp; Authentication</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage password rotation and optional Time-based One-Time Password (TOTP) MFA for {adminEmail}.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Change Password</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={changePassword} className="space-y-4">
              <div className="space-y-1.5">
                <Label>New Password (min 10 chars)</Label>
                <Input type="password" minLength={10} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Confirm Password</Label>
                <Input type="password" minLength={10} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>
              <Button type="submit" disabled={savingPw}>
                {savingPw ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                Update Password
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Multi-Factor Authentication (TOTP)</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {mfaFactors.some((f) => f.status === 'verified') ? (
              <div className="flex items-center gap-2">
                <Badge variant="success">MFA Active</Badge>
                <span className="text-xs text-[var(--text-secondary)]">Authenticator app verified.</span>
              </div>
            ) : (
              <>
                <p className="text-xs text-[var(--text-secondary)]">
                  Add an authenticator app (Google Authenticator, 1Password, Authy) for stronger admin protection.
                </p>
                {!qrSvg ? (
                  <Button type="button" variant="outline" onClick={startMfaEnroll} disabled={enrolling}>
                    {enrolling ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                    Enable TOTP MFA
                  </Button>
                ) : (
                  <form onSubmit={verifyMfaEnroll} className="space-y-3">
                    <div className="inline-block rounded-xl bg-white p-3" dangerouslySetInnerHTML={{ __html: qrSvg }} />
                    <div className="space-y-1.5">
                      <Label>Enter 6-digit code from app</Label>
                      <Input value={totpCode} onChange={(e) => setTotpCode(e.target.value)} placeholder="123456" />
                    </div>
                    <Button type="submit" size="sm">Verify &amp; Activate MFA</Button>
                  </form>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
