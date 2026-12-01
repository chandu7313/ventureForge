"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { KeyRound, ShieldAlert, UserRound } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { logout, useMe, useRefreshMe } from "@/hooks/useMe";
import { Avatar } from "@/components/app/AppShell";
import { Badge, Button, Card, CardHeader, Field, PageHeader, inputCls } from "@/components/app/ui";

export default function SettingsPage() {
  const { data: me } = useMe();
  const refresh = useRefreshMe();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [pwd, setPwd] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [pwdBusy, setPwdBusy] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (me?.name) setName(me.name);
  }, [me?.name]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiClient("/api/v1/users/me", { method: "PATCH", data: { name } });
      refresh();
      toast.success("Profile updated");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwd.newPassword !== pwd.confirm) return toast.error("New passwords don't match");
    setPwdBusy(true);
    try {
      await apiClient("/api/v1/users/password", { method: "POST", data: pwd });
      setPwd({ currentPassword: "", newPassword: "", confirm: "" });
      refresh();
      toast.success(me?.hasPassword ? "Password changed" : "Password set — you can now sign in with email too");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setPwdBusy(false);
    }
  };

  const deleteAccount = async () => {
    if (!confirm("This permanently deletes your account, ideas, reports and chats. Continue?")) return;
    setDeleting(true);
    try {
      await apiClient("/api/v1/users/me", { method: "DELETE", data: { confirm: confirmEmail } });
      toast.success("Account deleted");
      await logout();
    } catch (err: any) {
      toast.error(err.message);
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Account" title="Settings" subtitle="Manage your profile, security and data." />

      <Card className="p-6">
        <CardHeader icon={UserRound} title="Profile" subtitle="How you appear in VentureForge" />
        <form onSubmit={saveProfile} className="mt-6 grid gap-6 md:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center gap-2">
            <Avatar name={me?.name || me?.email} url={me?.avatarUrl} size={80} />
            <Badge tone="green">{me?.plan === "FREE" ? "Free plan" : me?.plan}</Badge>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name">
              <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={80} required />
            </Field>
            <Field label="Email" hint="Can't be changed">
              <input className={`${inputCls} opacity-60`} value={me?.email || ""} disabled />
            </Field>
            <div className="sm:col-span-2">
              <Button type="submit" loading={saving} disabled={!name || name === me?.name}>
                Save changes
              </Button>
            </div>
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <CardHeader icon={KeyRound} title={me?.hasPassword ? "Change password" : "Set a password"} subtitle={me?.hasPassword ? "Use at least 8 characters with a letter and a number." : "You signed up with Google. Add a password to also sign in with email."} />
        <form onSubmit={changePassword} className="mt-6 grid gap-4 sm:grid-cols-3">
          {me?.hasPassword && (
            <Field label="Current password">
              <input type="password" autoComplete="current-password" className={inputCls} value={pwd.currentPassword} onChange={(e) => setPwd({ ...pwd, currentPassword: e.target.value })} required />
            </Field>
          )}
          <Field label="New password">
            <input type="password" autoComplete="new-password" className={inputCls} value={pwd.newPassword} onChange={(e) => setPwd({ ...pwd, newPassword: e.target.value })} minLength={8} required />
          </Field>
          <Field label="Confirm new password">
            <input type="password" autoComplete="new-password" className={inputCls} value={pwd.confirm} onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })} minLength={8} required />
          </Field>
          <div className="sm:col-span-3">
            <Button type="submit" variant="secondary" loading={pwdBusy}>
              {me?.hasPassword ? "Update password" : "Set password"}
            </Button>
          </div>
        </form>
      </Card>

      <Card className="border-rose-500/20 p-6">
        <CardHeader icon={ShieldAlert} title="Danger zone" subtitle="Deleting your account removes all ideas, reports, chats and remaining credits. This cannot be undone." />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
          <Field label={`Type ${me?.email ?? "your email"} to confirm`}>
            <input className={`${inputCls} sm:w-80`} value={confirmEmail} onChange={(e) => setConfirmEmail(e.target.value)} placeholder={me?.email} />
          </Field>
          <Button variant="danger" onClick={deleteAccount} loading={deleting} disabled={confirmEmail !== me?.email}>
            Delete account
          </Button>
        </div>
      </Card>
    </div>
  );
}
