import { LoginForm } from './_components/LoginForm';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Alarth Green</h1>
          <p className="text-gray-500">Solar Request Tracker Dashboard</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}