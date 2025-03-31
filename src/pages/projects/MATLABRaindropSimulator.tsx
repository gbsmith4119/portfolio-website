import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => {
          navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className="absolute top-2 right-2 z-10 rounded bg-white/10 px-2 py-1 text-sm  hover:bg-white/20"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <SyntaxHighlighter language="matlab" style={oneDark} showLineNumbers>
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default function MATLABRainDropSimulator() {
  return (
    <section className="p-6  rounded-lg shadow-lg">
      <h3 >Raindrop Window Simulator</h3>
      <p className="mb-6 text-gray-700">
        A MATLAB-based simulation that models raindrops falling on a car windshield, combining and sliding based on size and adjacency, visualized in real-time.
      </p>

      {/* Problem Section */}
      <div className="mb-8">
        <h4 className="text-xl font-semibold  mb-2">Problem</h4>
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <p className="flex-1">
            Simulating raindrop behavior on a surface like a windshield involves tracking random drops, their growth, merging, and sliding. Doing this manually or without visualization is tedious and impractical for understanding dynamic patterns.
          </p>
          <div className="flex-1">
            <CodeBlock
              code={`% Manual representation of a small 3x3 window:
window = [0 1 0;  % One drop at (2,1)
          0 0 0;
          0 0 0];
% Becomes complex with more drops and interactions`}
            />
          </div>
        </div>
      </div>

      {/* Solution Section */}
      <div className="mb-8">
        <h4 className="text-xl font-semibold  mb-2">Solution</h4>
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <p className="flex-1">
            This MATLAB tool creates a matrix-based window where raindrops are randomly added, merged with adjacent drops, and slide down when they exceed a size threshold. The simulation runs for a user-specified time, plotting updates dynamically.
          </p>
          <div className="flex-1">
            <CodeBlock
              code={`% Main simulation loop
tTotal = input('How many seconds would you like to simulate? (Integer value)\\n> ');
tNow = 0;
while tNow < tTotal
    window = addRandomDrop(window, w, h);
    updatePlot(window, maxDrops);
    % Check adjacency and sliding
    for row = 1:h
        for col = 1:w
            window = isDropAdjacent(window, row, col);
            window = isDropSliding(window, row, col, maxDrops);
        end
    end
    updatePlot(window, maxDrops);
    pause(0.1);
    tNow = tNow + 1;
end`}
            />
          </div>
        </div>
      </div>

      {/* Approach Section */}
      <div className="mb-8">
        <h4 className="text-xl font-semibold  mb-2">Approach</h4>
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <ul className="flex-1 list-disc pl-5">
            <li>Initialize an 8x10 matrix representing the windshield</li>
            <li>Add random raindrops with a value of 1</li>
            <li>Check adjacency to merge drops, increasing their size</li>
            <li>Trigger sliding when drops exceed a size of 3, moving them downward</li>
            <li>Visualize drops as circles (small) or triangles (sliding) in real-time</li>
          </ul>
          <div className="flex-1">
            <CodeBlock
              code={`function window = addRandomDrop(window, w, l)
    colAdded = randi(w);       % Random column
    rowAdded = randi(l);       % Random row
    if window(rowAdded, colAdded) < 8
        window(rowAdded, colAdded) = window(rowAdded, colAdded) + 1;
    end
    fprintf('\\nDrop Added:\\nValue = %0.0f\\nPosition = (%0.0f, %0.0f)\\n', ...
        window(rowAdded, colAdded), colAdded, rowAdded)
end`}
            />
          </div>
        </div>
      </div>

      {/* Key Function Section */}
      <div className="mb-8">
        <h4 className="text-xl font-semibold  mb-2">Key Function: Drop Merging</h4>
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <p className="flex-1">
            The `isDropAdjacent` function checks all eight surrounding positions of a drop. If adjacent drops are found, their sizes are combined into the current drop, with priority given to merging downward. This mimics real-world raindrop behavior on a vertical surface.
          </p>
          <div className="flex-1">
            <CodeBlock
              code={`function window = isDropAdjacent(window, r, c)
    temp = window(r, c);
    below = false;
    if window(r,c) > 0
        if r - 1 > 0
            if window(r-1, c) > 0
                fprintf(['\\nDrop at (%0.0f, %0.0f) combined with ' ...
                    '(%0.0f, %0.0f)\\n'], c, r, c, r-1)
                temp = temp + window(r-1, c);
                window(r-1, c) = 0;
                below = true;
            end
        end
        % Additional checks for other directions...
        if below
            window(r-1, c) = temp;
        else
            window(r,c) = temp;
        end
    end
end`}
            />
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div>
        <h4 className="text-xl font-semibold  mb-2">Results</h4>
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <p className="flex-1">
            The simulator effectively models raindrop dynamics, showing growth, merging, and sliding on a windshield. The real-time plot provides an intuitive visual, with blue circles for small drops and triangles for sliding ones, enhancing understanding of the process.
          </p>
          <div className="flex-1">
            <CodeBlock
              code={`function updatePlot(window, maxDrops)
    for row = h:-1:1
        for col = w:-1:1
            if window(row, col) > maxDrops
                plot(col, row, 'bv', 'MarkerSize', window(row, col)+4, ...
                'MarkerFaceColor', 'b')
            elseif window(row, col) > 0
                plot(col, row, 'bo', 'MarkerSize', window(row, col)+4, ...
                'MarkerFaceColor', 'b')
            else
                plot(col, row, 'wo', 'MarkerSize', 12, 'MarkerFaceColor', 'w')
            end
        end
    end
end`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}