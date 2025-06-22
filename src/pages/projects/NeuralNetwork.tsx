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

      {/* Inspiration Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-lg font-semibold">Inspiration</h4>
          <p>
            Artifical Intellegence, Machine Learning, and Neural Networks are fascinating topics but
            they are usually portrayed as a black box that no one really understands. While this is 
            technically correct to an extent, it discouraged me from ever persuing the topic. However
            recently I came across an amazing <a href="https://youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&si=ugqKwwc9CNiDfP_m" className="text-accent font-bold">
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
            For this project I used the Pandas python library to import a dataframe of the MNIST database of handwritten 
            digits. Since the data was a collection of values between 0 and 255, I was able to use the 
            'astype()' method to store the data as an unsigned 8 bit integer. This significantly reduced
            the size of the data and allowed for faster loading times. I then created a class that stores 
            the network's neuron values, weights, and biases in dictionaries whose key corresponds to a 
            layer in the network. I wrote class functions for the network's core algorithms: Feeding 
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
      {/* Code */}
      <h4 className="mb-2 text-lg font-semibold">Object Code</h4>

      <CodeBlock
        code={`#   Imports =======================================================================================
from typing import Final
from timeit import timeit
from datetime import datetime as dt
from random import shuffle
from matplotlib import pyplot as plt
from time import sleep
import numpy as np
import pandas as pd
import pickle as pk
import os
#   ===============================================================================================`}
      />
      <CodeBlock
        code={`#   Handwritten Number Classification Neural Network ==============================================
class GrayNumberNetwork:
    def __init__(self, inputs = 784, outputs = 10, neurons = 16, layers = 2):
        self.NUM_INPUTS: Final[int] = inputs
        self.NUM_OUTPUTS: Final[int] = outputs
        self.NUM_NEURONS: Final[int] = neurons
        self.NUM_LAYERS: Final[int] = layers

        self.data: list[tuple] = []
        self.network: dict[int, np.ndarray[int, np.dtype[np.float64]]] = {}
        self.biases: dict[int, np.ndarray[int, np.dtype[np.float64]]] = {}
        self.weights: dict[int, np.ndarray[int, np.dtype[np.float64]]] = {}

        self.losses: np.ndarray[int, np.dtype[np.float64]] = np.array([])
        self.cost_gradient: dict[str, dict[int, np.ndarray[int, np.dtype[np.float64]]]] = {'W': {}, 'B': {}}
        self.attempt: int = 0

        self.initialize_network()
        if not self.load_network():
            self.random_initial_biases()
            self.random_initial_weights()
        self.initialize_cost_changes()
        print('\nNETWORK SETUP COMPLETE!!!')
    
    def feed_forward(self) -> None:
        '''
        Takes the input at self.network[0] and calculates each consecutive layer. For the 
        calculation of hidden layers a weighted sum of the previous layer is passed into 
        the ReLU function. For the calculation of the final layer the weighted sum is passed 
        through a soft max function.
        '''
        L = len(self.network)
        for layer in range(L-1):
            Z = self.weighted_sum(self.network[layer], self.weights[layer], self.biases[layer])
            if layer == L-2:
                self.network[layer+1] = self.softmax(Z)
                return
            self.network[layer+1] = self.ReLU(Z)

    def propogate_backwards(self, desired_out: np.ndarray[int, np.dtype[np.float64]], layer = iter) -> np.ndarray[int, np.dtype[np.float64]]:
        '''
        Calculates the negative cost gradient for each weight and bias. These gradients are
        added up in self.cost_gradient variable to be averaged over a chunk of training data.
        '''
        if layer == iter:
            #   Create a Network iterator on the first call -----------------------------------
            layer = iter(self.network)
            next(layer)
        L = next(layer)
        L_min1 = L-1

        #   Compute relevant derivatvies ----------------------------------------------------------
        Z = self.weighted_sum(self.network[L_min1], self.weights[L_min1], self.biases[L_min1])
        if L == self.NUM_LAYERS+1:
            dC_dA = (self.network[L] - desired_out)
            dA_dZ = 1
        else:
            dC_dA = self.propogate_backwards(desired_out, layer)
            dA_dZ = np.where(Z > 0, 1, 0)
        dC_dZ = dC_dA * dA_dZ

        #   Compute dC/dW -------------------------------------------------------------------------
        dC_dW = np.outer(dC_dZ, self.network[L_min1])
        self.cost_gradient['W'][L_min1] += dC_dW

        #   Compute dC/dB -------------------------------------------------------------------------
        # dZ_dB = 1 so dC/dB is really just dC/dZ
        self.cost_gradient['B'][L_min1] += dC_dZ
        
        #   Return dC/dAmin1 ----------------------------------------------------------------------
        return self.weights[L_min1].T @ dC_dZ

    def input(self, input_vector: np.ndarray[int, np.dtype[np.float64]]) -> np.ndarray[int,np.dtype[np.float64]]:
        '''A function used to input data into the network. Returns the output of the network.'''
        self.network[0] = input_vector
        self.feed_forward()
        return self.network[len(self.network)-1]

    def train(self, training_data: list[tuple], lr: float = LEARNING_RATE, save: bool = True) -> np.float64:
        '''
        The function used to train the network. The data is broken up into smaller chunks which run 
        the feed forward and propogate backward functions. After a chunk has completed the average
        cost and cost gradient are calculated. Then the cost gradient is used to adjust the weights
        and biases. The process repeats until all data has gone through this process. 'training_data' 
        is a list of tuples containing (Input Vector, Correct Answer Vector). 'lr' is the learning rate
        which is multiplied by the cost gradient before adjusting the weights and biases. 'save' specifies
        if the weight and bias adjustments should be saved upon the function finishing. Default is True.
        '''
        #   Train over all the data sets ----------------------------------------------------------
        print('TRAINING!!!')
        average_cost = 0
        round = 0
        while len(training_data) > 0:
            costs = 0
            try:
                chunk = training_data[0:499]
                training_data = training_data[500:]
            except IndexError:
                chunk = training_data
                training_data = []
            for img, val in chunk:
                output = self.input(img)
                costs += self.cost(output, val)
                self.propogate_backwards(val)
                self.attempt += 1
            average_cost += costs / self.attempt

            #   Update the weights and biases -----------------------------------------------------
            for layer in range(self.NUM_LAYERS+1):
                self.weights[layer] -= lr * self.cost_gradient['W'][layer] / self.attempt
                self.biases[layer] -= lr * self.cost_gradient['B'][layer] / self.attempt

            #   Reset the training data -----------------------------------------------------------
            self.initialize_cost_changes()
            self.attempt = 0
            round += 1
        if save == True:
                self.save()
        return np.float64(average_cost / round)

    def test(self, testing_data: list[tuple]) -> np.float64:
        '''
        The function used to test the network. A list of tuples containing (Input Vector, Correct 
        Answer Vector) should be supplied.
        '''
        #   Test over all the data sets ----------------------------------------------------------
        costs = 0
        correct = 0
        print('TESTING!!!')
        for img, val in testing_data:
            output = self.input(img)
            if np.argmax(output) == np.argmax(val):
                correct += 1
            costs = np.add(costs, self.cost(output, val))
            self.attempt += 1
        testing_cost = np.divide(costs, self.attempt)
        self.display_output(self.input(testing_data[-1][0]), testing_data[-1][1])
        print('='*36+'\nTesting Average Cost:\t%.5f' % testing_cost)
        len_data = len(testing_data)
        print('Answer Ratio:\t%d/%d' % (correct, len_data))
        print(f'Accuracy:\t{np.round((correct/len_data)*100, 2)}%')
        print('='*36+'\n')
        self.attempt = 0
        return testing_cost

    def reset(self) -> None:
        self.initialize_network()
        self.random_initial_biases()
        self.random_initial_weights()
        self.save()

    def save(self) -> None:
        try:
            with open(WEIGHT_SAVE_FILE, 'wb') as f:
                pk.dump(self.weights, f)
            with open(BIAS_SAVE_FILE, 'wb') as f:
                pk.dump(self.biases, f)
        except FileNotFoundError:
            with open(WEIGHT_SAVE_FILE, 'x') as f:
                f.close()
            with open(BIAS_SAVE_FILE, 'x') as f:
                f.close()
            self.save()
        except OSError:
            print('Save Error! Trying again.')
            sleep(1)
            self.save()

    def load_network(self) -> bool:
        if os.path.exists(WEIGHT_SAVE_FILE) and os.path.exists(BIAS_SAVE_FILE):
            with open(WEIGHT_SAVE_FILE, 'rb') as f:
                self.weights = pk.load(f)
            with open(BIAS_SAVE_FILE, 'rb') as f:
                self.biases = pk.load(f)
            return True 
        return False

    def cost(self, output, desired) -> np.float64:
        epsilon = 1e-12  # to avoid log(0)
        output = np.clip(output, epsilon, 1. - epsilon)
        return -np.sum(desired * np.log(output))

    def weighted_sum(self, input_activations, weights, biases) -> np.ndarray[int,np.dtype[np.float64]]:
        return weights @ input_activations + biases
        return 1/(1 + np.exp(-Z))

    def ReLU(self, x):
        return np.maximum(x*0.01, x)

    def softmax(self, x):
        exp_x = np.exp(x - np.max(x))
        return exp_x / np.sum(exp_x)

    def display_output(self, output, expected_vector: np.ndarray[int, np.dtype[np.float64]], name: str = 'OUTPUT vs EXPECTED') -> None:
        print(f'-------- {name} --------\n')
        for num in range(len(output)):
            print('%2d:\t%0.4f\t->  %0.4f' % (num, output[num], expected_vector[num]))
        print('-'*36)

    def import_data(self, file_location, data_type='uint8') -> None:
        '''Imports data from a CSV file. Saves the correctly formatted data for the network to self.data.'''
        df = self.get_dataframe(file_location, data_type)
        answers = self.get_correct_response_vectors(df)
        inputs = self.get_pixel_vectors(df)
        self.data = list(zip(inputs, answers))
        print('\nLOADED DATA!')

    def get_dataframe(self, file, data_type):
        df = pd.read_csv(file)
        df[df.columns] = df[df.columns].astype(data_type)
        return df

    def get_correct_response_vectors(self, dataframe):
        correct_responses = dataframe[dataframe.columns[0]].to_numpy()
        all_responses = np.zeros((len(correct_responses), 10), dtype=np.float64)
        all_responses[np.arange(len(correct_responses)), correct_responses] = 1
        return all_responses

    def desired_out_vector(self, num:int) -> np.ndarray[int, np.dtype[np.float64]]:
        result = np.zeros(10, dtype=np.float64)
        result[num-1] = 1
        return result
    
    def get_pixel_vectors(self, dataframe: pd.DataFrame) -> np.ndarray[int, np.dtype[np.float64]]:
        all_vectors = np.divide(dataframe[dataframe.columns[1:]].to_numpy(), 255)
        return all_vectors

    def initialize_network(self):
        self.network[0] = np.zeros(self.NUM_INPUTS, dtype=np.float64)
        for i in range(self.NUM_LAYERS):
            self.network[i+1] = np.zeros(self.NUM_NEURONS, dtype=np.float64)
        self.network[self.NUM_LAYERS+1] = np.zeros(self.NUM_OUTPUTS, dtype=np.float64)

    def initialize_cost_changes(self):
        for layer in range(len(self.network)-1):
            len_layer = len(self.network[layer])
            len_next = len(self.network[layer+1])
            self.cost_gradient['W'][layer] = np.zeros((len_next, len_layer))
            self.cost_gradient['B'][layer] = np.zeros(len_next)

    def random_initial_weights(self) -> None:
        ''''''
        for layer in range(len(self.network)-1):
            len_layer = len(self.network[layer])
            self.weights[layer] = np.random.randn(len(self.network[layer+1]), len_layer) * np.sqrt(2/len_layer)

    def random_initial_biases(self) -> None:
        for layer in range(len(self.network)-1):
            self.biases[layer] = np.random.randn(len(self.network[layer+1])) * np.sqrt(2/len(self.network[layer]))
#   ===============================================================================================`}
      />
      <CodeBlock
        code={`#   Functions =====================================================================================
def main() -> None:
    #   Run the Network --------------------------------------------------------------------
    net = GrayNumberNetwork()
    net.import_data(TRAINING_FILE)
    
    try:
        for i in range(10):
            shuffle(net.data)
            print(f'cost after training run #{i+1}:\t{net.train(net.data[0:29999])}')
        net.test(net.data[30000:41999])
    except KeyboardInterrupt:
        print('Exiting and saving!!!')
        net.save()
#   ===============================================================================================

if __name__ == '__main__':
    print(f'Time at Program Start: {dt.now()}')
    print('Program ran in:\n%.2f minutes' % (timeit(main, number=1)/60))
`}
      />
    </section>
  );
}

import NeuralNetworkCoverIMG from "@/assets/images/NeuralNetwork/3Blue1Brown_NeuralNetwork_IMG.png";
import NetworkResultsIMG from "@/assets/images/NeuralNetwork/NetworkResultsIMG.png";
import NetworkShowcaseVID from "@/assets/images/NeuralNetwork/NetworkShowcase.mp4";
