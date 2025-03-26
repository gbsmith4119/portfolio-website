import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
// A simple CodeBlock component that allows code copying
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
        className="absolute top-2 right-2 z-10 rounded bg-white/10 px-2 py-1 text-sm text-white hover:bg-white/20"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <SyntaxHighlighter language="python" style={oneDark} showLineNumbers>
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default function LogicProject() {
  return (
    <section className="p-4">
      <h3 className="mb-2 text-xl font-bold">Truth Table Generator</h3>
      <p className="mb-4">
        A Python-based tool that automates the creation of truth tables for
        logical expressions, eliminating the exponential headache of manual
        table generation.
      </p>

      {/* Problem Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Problem</h4>
          <p>
            Creating truth tables by hand becomes impractical as the number of
            variables grows. With n variables, you need 2ⁿ rows—manageable for 2
            variables (4 rows) but unfeasible for 10 variables (1024 rows).
          </p>
        </div>
        <div>
          <CodeBlock
            code={`// For 2 variables:
p  q  p ∧ q
T  T    T
T  F    F
F  T    F
F  F    F`}
          />
        </div>
      </div>

      {/* Solution Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Solution</h4>
          <p>
            The generator uses Python to automate the creation of an
            Excel-compatible CSV file. Users can either create a new truth table
            or open an existing one. Logical expressions entered by the user are
            processed, added as headers, and the resulting table is saved for
            later use.
          </p>
        </div>
        <div>
          <CodeBlock
            code={`from TruthTableObjects import TruthTable

# Initialize with user's name
TT = TruthTable(input('What is your name:\n> '))

# Choose operation: Create new (C) or Open existing (O)
file = input('Would you like to (C)reate, (O)pen, or (Q)uit?\n> ').upper()
if file == 'C':
    TT.create()
elif file == 'O':
    TT.openExisting()`}
          />
        </div>
      </div>

      {/* Approach Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Approach</h4>
          <ul className="list-disc pl-4">
            <li>Initialize a TruthTable object with a user-defined name.</li>
            <li>Create or open a CSV file that holds the truth table.</li>
            <li>
              Process user input to analyze and add logical expressions to the
              table via a recursive function.
            </li>
            <li>Save the table as an Excel (.xlsx) file for easy access.</li>
          </ul>
        </div>
        <div>
          <CodeBlock
            code={`# Process commands for table modification
cmd = input("New Statement (N), Get Values (G), Print Table (P), or Close (C):\n> ").upper()
while cmd != 'C':
    if cmd == 'N':
        statement = input("Enter logical statement:\n> ")
        try:
            TT.statementAnalysis(statement)
            TT.getHeaderValues(f"({statement})", True)
        except:
            print('Invalid input.')
    elif cmd == 'G':
        TT.getHeaderValues(input("Header name:\n> "), True)
    elif cmd == 'P':
        TT.tablePrint()
    cmd = input("Command (N/G/P/C):\n> ").upper()`}
          />
        </div>
      </div>

      {/* Results Section */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Results</h4>
          <p>
            The Truth Table Generator successfully automates truth table
            creation. It handles file operations, processes logical expressions,
            and outputs a complete, user-friendly Excel file. This streamlines
            what was once an arduous manual task.
          </p>
        </div>
        <div>
          <CodeBlock
            code={`# Save and cleanup
save = input("Save changes? (Y/n):\n> ").upper()
if save == 'Y':
    TT.save2file()
    print('Changes Saved!')
TT.clearTable()`}
          />
        </div>
      </div>
    </section>
  );
}
