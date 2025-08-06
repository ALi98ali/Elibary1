import { SignIn, SignUp, useUser } from "@clerk/nextjs"

interface SecureAuthFormProps {
  mode: 'login' | 'register'
}

export default function SecureAuthForm({ mode }: SecureAuthFormProps) {
  // Clerk handles all auth UI, validation, and session management
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      {mode === 'register' ? <SignUp routing="hash" /> : <SignIn routing="hash" />}
    </div>
  )
}