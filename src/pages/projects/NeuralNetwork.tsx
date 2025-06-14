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

export default function NeuralNetwork() {
  return (
    <section className="p-4">
      <h3 className="mb-2 text-xl font-bold">Neural Network for Handwritten Number Classification</h3>
      <p className="mb-4">
        A neural network that is written in python and capable of classifying handwritten numbers.
      </p>

      {/* Problem Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Inspiration</h4>
          <p>
            Artifical Intellegence, Machine Learning, and Neural Networks are fascinating topics but
            they are usually portrayed as a black box that no one really understands. While this is 
            technically correct to an extent, it discouraged me from ever persuing the topic. However
            recently I came across an amazing <a href="https://youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&si=ugqKwwc9CNiDfP_m">
            3Blue1Brown video series</a> on youtube which walks through the theory, intuition, and 
            calculus behind neural networks. The series shined a spotlight on just how amazing and 
            surprisingly simple neural networks. With this new inspiration I decided to make my own
            from scatch using python.
          </p>
        </div>
        <div>
          <img src={NeuralNetworkCoverIMG} alt="NeuralNetworkCoverIMG" className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>

      {/* Overview Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Overview</h4>
          <p>
            For this project I imported the MNIST database of handwritten digits with the Pandas python 
            library. Since the data was a collection of values between 0 and 255, I was able to use the 
            'astype()' method to store the data as an unsigned 8 bit integer. This significantly reduced
            the size of the data and allowed for faster loading times. I then created a class that stores 
            the network's neuron values, weights, and biases in a dictionary whose key corresponds to the 
            layer of the network. I wrote class functions for the network's core algorithms: Feeding 
            Forward and Backpropogation. Using the NumPy library I vectorized the neural network 
            computations which significantly reduced the runtime of the network. I trained the network for
            around 18 hours before testing and got the results pictured in the image on the right.
          </p>
        </div>
        <div>
          <img src={NetworkResultsIMG} alt="NetworkResultsIMG" className="w-full h-auto rounded-lg border-4 border-black" />
        </div>
      </div>
      {/* Showcase Section */}
      <h4 className="mb-1 text-lg font-semibold">Showcase</h4>

      <div className="">
        <video
              src={NetworkShowcaseVID}
              controls
              preload="canplay"
              className="object-fit aspect-video"
            />
      </div>
    </section>
  );
}

import NeuralNetworkCoverIMG from "@/assets/images/NeuralNetwork/3Blue1Brown_NeuralNetwork_IMG.png";
import NetworkResultsIMG from "@/assets/images/NeuralNetwork/NetworkResultsIMG.png";
import NetworkShowcaseVID from "@/assets/images/NeuralNetwork/NetworkShowcase.mp4";
