import Link from "next/link";

export default function Success() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="text-5xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold mb-4">You&apos;re all set!</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Your license key is on its way to your inbox. Check your email and
          follow the instructions to get started.
        </p>
        <div className="bg-gray-50 rounded-xl p-6 text-left space-y-4 text-sm text-gray-600">
          <p className="font-medium text-gray-900">Next steps:</p>
          <ol className="space-y-3 list-decimal list-inside">
            <li>Check your email for your license key</li>
            <li>
              <strong>Desktop app:</strong> download the installer for your
              platform and enter the key when prompted
            </li>
            <li>
              <strong>Self-hosted:</strong> follow the Docker setup guide and
              set <code className="bg-gray-200 px-1 rounded">LICENSE_KEY</code>{" "}
              in your <code className="bg-gray-200 px-1 rounded">.env</code>
            </li>
          </ol>
        </div>
        <p className="text-sm text-gray-400 mt-8">
          Didn&apos;t get the email? Check your spam folder or reply and we&apos;ll
          resend it.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          ← Back to airecall.app
        </Link>
      </div>
    </main>
  );
}
