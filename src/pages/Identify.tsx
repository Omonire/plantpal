import { useState, useRef } from 'react';
import { identifyPlant, hasPlantNetKey } from '../lib/plantnet';
import type { IdentificationResult } from '../types';
import { Upload } from 'lucide-react';

export default function Identify() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<IdentificationResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function onFile(f: File) {
    setFile(f);
    setResults(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  }

  async function run() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const r = await identifyPlant(file);
      setResults(r);
    } catch (e: any) {
      setError(e?.message || 'Identification failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Identify a plant</h1>
      <p className="text-gray-600 text-sm">
        Upload a photo of a leaf or whole plant. {hasPlantNetKey() ? 'Using PlantNet API.' : 'Demo mode (no API key set) — results are simulated.'}
      </p>

      <div className="bg-white rounded-2xl border border-green-100 p-6">
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-green-200 rounded-xl p-8 text-center cursor-pointer hover:bg-green-50 transition"
        >
          {preview ? (
            <img src={preview} alt="preview" className="max-h-64 mx-auto rounded-lg" />
          ) : (
            <div className="flex flex-col items-center gap-2 text-gray-500">
              <Upload className="w-8 h-8" />
              <span>Click to upload a photo</span>
            </div>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        />
        <div className="mt-4 flex gap-3">
          <button
            onClick={run}
            disabled={!file || loading}
            className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium disabled:opacity-50 hover:bg-green-700"
          >
            {loading ? 'Identifying...' : 'Identify'}
          </button>
          {file && (
            <button
              onClick={() => {
                setFile(null);
                setPreview(null);
                setResults(null);
              }}
              className="px-5 py-2 rounded-lg border border-gray-200"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-4 rounded-xl">{error}</div>}

      {results && (
        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Results</h2>
          {results.map((r, i) => (
            <div key={i} className="bg-white rounded-xl border border-green-100 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-lg">{r.commonName}</div>
                  <div className="text-sm text-gray-500 italic">{r.species}</div>
                </div>
                <div className="text-sm font-medium text-green-700">
                  {(r.score * 100).toFixed(0)}% match
                </div>
              </div>
              <div className="mt-3 grid sm:grid-cols-2 gap-2 text-sm">
                <CareLine label="Watering" value={r.care.watering} />
                <CareLine label="Light" value={r.care.light} />
                <CareLine label="Temperature" value={r.care.temperature} />
                <CareLine label="Humidity" value={r.care.humidity} />
                <CareLine label="Soil" value={r.care.soil} />
                <CareLine label="Fertilizer" value={r.care.fertilizer} />
              </div>
              <p className="mt-2 text-sm text-gray-600">{r.care.tips}</p>
              <LinkButton result={r} preview={preview} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CareLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-green-50 rounded-lg p-2">
      <div className="text-xs font-semibold text-green-700">{label}</div>
      <div className="text-gray-700">{value}</div>
    </div>
  );
}

function LinkButton({ result, preview }: { result: IdentificationResult; preview: string | null }) {
  function save() {
    sessionStorage.setItem(
      'plantpal:pending',
      JSON.stringify({ species: result.species, commonName: result.commonName, photo: preview, care: result.care })
    );
    window.location.href = '/plants/add';
  }
  return (
    <button onClick={save} className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700">
      Add to my plants
    </button>
  );
}