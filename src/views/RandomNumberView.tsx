import RandomNumber from "../components/RandomNumber";

export default function RandomNumberView() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full">
        <RandomNumber />
      </div>
    </div>
  );
}
