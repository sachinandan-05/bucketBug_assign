import { KeyValueBuilder } from '@/components/key-value/KeyValueBuilder';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6 h-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Dynamic Config Builder</h1>
            <p className="text-neutral-500 mt-1">Create scalar and nested JSON structures visually.</p>
          </div>
          <div className="flex gap-2">
            {/* Future actions like Export/Import can go here */}
          </div>
        </div>

        <KeyValueBuilder />
      </div>
    </main>
  );
}
