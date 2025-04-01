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
            <li>Initialize a TruthTable object</li>
            <li>Generate a new truth table or open an existing truth table file</li>
            <li>
              Process user input to analyze new logical expressions using generated values then add these expressions and their values to the
              table via a recursive function.
            </li>
            <li>Save the table as a CSV (.csv) file for easy access.</li>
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

      {/* Object Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Truth Table Object</h4>
          <p>
            The Truth Table Object is made up of 7 variables including the user's name, the file's name, the number of rows, the number of columns, a dictionaray
            which contains table data, a list which contains all of the current headers, and a list of potential inital headers. The most crutial variable is the
            table dictionary. This dictionary has a key for each header in the truth table. The value at this key is a list of strings that correspond to the value
            of True or False. On a call of the recursive function statementAnalysis(x), the user inputed string 'x' is broken up into 3 pieces: 'h1', 'op', and 'h2'. 'h1'
            is the first variable in 'x' while 'h2' is either a new call statementAnalysis(h2) or the last variable in the call. Now that 'h1' and 'h2' have been found
            they are inputed as a key into the table dictionary to get the list of values. These values are compared with the operator 'op' in the function
            TFCompare(L1, L2, Operator) which returns a list of the compared values. With the new values and the new header 'h1' + 'op' + 'h2', the table is updated with
            the header as a key and the list as its value. At the end of the call, a list containing the current comparison values is returned. The result after the intial
            call is resolved will be an updated dictionary with all of the truth table keys and values.
          </p>
        </div>
        <div>
          <CodeBlock
            code={`def statementAnalysis(self, x):
      if not self.statementIsValid(x):
          print('Invalid statement. Please try again.')
          return
      x = x.replace(' ', '')
      if x[0] != '(':
          x = '(' + x + ')'
      
      op = str()
      h1 = str()
      h1Values = list()
      h2 = str()
      h2Values = list()

      if x[1] == '~':
          op = x[3]
          h1 = x[2]
          h1Values = self.negateList(self.table[h1])
          h1 = '~' + h1
      elif x[1] in self.table:
          op = x[2]
          h1 = x[1]
          h1Values = self.table[h1]

      i = x.count('(', 1)
      if i > 0:
          h2 = x[x.index('(', 1):-1]
          h2Values = self.statementAnalysis(h2)
      else:
          opIndex = x.index(op)
          if x[opIndex + 1] == '~':
              h2 = x[opIndex+2]
              h2Values = self.negateList(self.table[h2])
              h2 = '~' + h2
          else:
              h2 = x[opIndex+1]
              h2Values = self.table[h2]

      final = '(%s%s%s)' % (h1, op, h2)
      finalValue = self.TFCompare(h1Values, h2Values, op)
      self.table.update({final : finalValue})
      self.table_check.append(final)
      self.tablePrint(col=final)
      return finalValue`}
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
      {/* Example Section */}
      <h4 className="mb-1 text-lg font-semibold">Example</h4>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 ">
        {[TT1, TT2, TT3, TT4, TT5, TT6].map((image, index) => (

          <img
            src={image}
            alt={`Example ${index + 1}`}
            className="rounded-lg shadow-md object-fill justify-center mx-auto my-auto"
          />
        ))}
      </div>

    </section>
  );
}


import TT1 from "@/assets/images/TruthTables/TruthTable_CMD_1.png";
import TT2 from "@/assets/images/TruthTables/TruthTable_CMD_2.png";
import TT3 from "@/assets/images/TruthTables/TruthTable_CMD_3.png";
import TT4 from "@/assets/images/TruthTables/TruthTable_CMD_4.png";
import TT5 from "@/assets/images/TruthTables/TruthTable_CMD_5.png";
import TT6 from "@/assets/images/TruthTables/TruthTable_CMD_6.png";