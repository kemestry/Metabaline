import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4 py-10">
      <Card className="w-full space-y-5">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-accent">Create your account</p>
          <h1 className="mt-2 text-3xl font-semibold text-text">Start with clarity</h1>
        </div>
        <div className="space-y-3">
          <Input placeholder="Name" />
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
        </div>
        <Button className="w-full">Create account</Button>
        <p className="text-sm text-muted">
          Already have an account? <Link href="/login">Log in</Link>
        </p>
      </Card>
    </main>
  );
}
