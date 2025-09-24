import RegisterForm from "../components/RegisterForm";

export default function RegisterFormView() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full">
        <RegisterForm />
      </div>
    </div>
  );
}
