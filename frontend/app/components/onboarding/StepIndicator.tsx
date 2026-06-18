"use client";

const STEPS = ["Foundation", "Personality", "Crisis", "Spending", "Generate"];

interface Props {
  current: number;
}

export default function StepIndicator({ current }: Props) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;

        return (
          <div key={label} className="flex items-center">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
              style={{
                background:
                  done || active
                    ? "linear-gradient(135deg, #4EF2C2, #2dd4aa)"
                    : "rgba(255,255,255,0.06)",
                color: done || active ? "#071424" : "#4a5568",
                border: `2px solid ${active || done ? "#4EF2C2" : "rgba(255,255,255,0.12)"}`,
                transform: active ? "scale(1.1)" : "scale(1)",
                boxShadow: active ? "0 0 16px rgba(78,242,194,0.4)" : "none",
              }}
            >
              {done ? "✓" : i + 1}
            </div>
            {i < STEPS.length - 1 && (
              <div
                className="w-8 h-0.5 mx-1 rounded transition-all duration-500"
                style={{
                  background:
                    i < current
                      ? "linear-gradient(90deg, #4EF2C2, #2dd4aa)"
                      : "rgba(255,255,255,0.08)",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
