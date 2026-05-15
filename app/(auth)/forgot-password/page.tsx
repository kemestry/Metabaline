import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4 py-10">
      <Card className="w-full space-y-5">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-accent">Account access</p>
          <h1 className="mt-2 text-3xl font-semibold text-text">Reset password</h1>
        </div>
        <Input type="email" placeholder="Email" />
        <Button className="w-full">Send reset link</Button>
      </Card>
    </main>
  );
}
