import { useState } from "react"
import { api, type ScanResponse } from "./api/client"
import { useAsync } from "./hooks/useAsync";
import { ScanForm } from "./components/ScanForm";
import { ResultTable } from "./components/ResultsTable";

function App() {

  const [scanResult, setScanResult] = useState<ScanResponse | null>(null);
  const { loading, run } = useAsync<ScanResponse>();

  const handleScanComplete = async (brandId: string, scanId: string) => {
    const result = await run(api.getScan(brandId, scanId));
    if (result) setScanResult(result);
  }



  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-8 py-4">
        <h1 className="text-xl font-semibold text-gray-800">
          AI Visibility Tracker
        </h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Track how your brand appears across AI search engines
        </p>
      </div>

      {/* Main */}
      <div className="max-w-5xl mx-auto px-8 py-8 flex flex-col gap-6">

        <ScanForm onScanComplete={handleScanComplete} />

        {loading && (
          <div className="text-center text-sm text-gray-400 py-8">
            Fetching results...
          </div>
        )}

        {scanResult && !loading && (
          <ResultTable
            results={scanResult.results}
            stats={scanResult.stats}
          />
        )}

      </div>
    </div>
  );
}

export default App
