import BarChart from '@/components/BarChart';

// All figures: amd_llm_lab_master.csv in the AMD_LLM_LAB repository.
export default function Mi300xRuns() {
  return (
    <>
      <p>
        How much memory does a language model actually need? Does making it smaller always make it cheaper to run? I
        wanted measured answers, so I ran the experiment and built <a href="https://amd-llm-lab.vercel.app">AMD LLM Lab</a>{' '}
        around the results.
      </p>

      <h2 id="setup" tabIndex={-1}>What I ran</h2>
      <p>
        One AMD Instinct MI300X, a GPU with 192 GB of memory, running ROCm. Six sizes of Qwen2.5 Instruct, from 0.5B to
        32B parameters. Precisions from 16-bit down to 2-bit, and prompts from 512 to 8,192 tokens. Each run generated
        128 tokens, and I recorded peak GPU memory and generation speed. That came to 57 runs.
      </p>

      <h2 id="size" tabIndex={-1}>Parameter count gets you close, not there</h2>
      <p>
        The usual estimate is parameters times bytes per parameter. At 16 bits, that means two bytes each. It works well
        for the biggest model: 32B has 32.8 billion parameters, so the estimate is about 65.5 GB, and I measured 65.4.
      </p>
      <p>
        It falls apart at the small end. The 0.5B model should need about 1 GB, and it peaked at 5.1. The 7B should need
        about 15 GB, and it peaked at 18.4. The cache, the activations and the framework all take their share, and on a
        small model that share is most of the bill.
      </p>
      <figure>
        <div className="chart-pair">
          <BarChart
            title="Peak memory, GB"
            bars={[
              { label: '0.5B', value: 5.1 },
              { label: '1.5B', value: 4.2 },
              { label: '3B', value: 10, text: '10.0' },
              { label: '7B', value: 18.4 },
              { label: '14B', value: 31.8 },
              { label: '32B', value: 65.4 },
            ]}
          />
          <BarChart
            title="Speed, tokens per second"
            bars={[
              { label: '0.5B', value: 77, text: '77.0' },
              { label: '1.5B', value: 70.7 },
              { label: '3B', value: 55.1 },
              { label: '7B', value: 66.8 },
              { label: '14B', value: 40.8 },
              { label: '32B', value: 30, text: '30.0' },
            ]}
          />
        </div>
        <figcaption>Six models at 16-bit precision with a 512-token prompt.</figcaption>
      </figure>
      <p>Speed isn’t a straight line either. The 7B model ran faster than the 3B.</p>

      <h2 id="quantising" tabIndex={-1}>Quantising was not a free win</h2>
      <p>
        I expected fewer bits to mean less memory and more speed. On this setup, with Optimum Quanto on top of
        Transformers, I got neither reliably.
      </p>
      <figure>
        <div className="chart-pair">
          <BarChart
            title="Peak memory, GB"
            bars={[
              { label: '16-bit', value: 18.4 },
              { label: '8-bit', value: 27, text: '27.0' },
              { label: '4-bit', value: 24.4 },
              { label: '2-bit', value: 13.1 },
            ]}
          />
          <BarChart
            title="Speed, tokens per second"
            bars={[
              { label: '16-bit', value: 66.8 },
              { label: '8-bit', value: 31.4 },
              { label: '4-bit', value: 19.6 },
              { label: '2-bit', value: 20.2 },
            ]}
          />
        </div>
        <figcaption>Qwen2.5 7B at four precisions with a 512-token prompt.</figcaption>
      </figure>
      <p>
        At 8 and 4 bits, the 7B model peaked <em>higher</em> than it did at 16 bits, and ran at less than half the speed.
        Only 2-bit brought the peak down. The data records the peak and not its cause, so I can’t say from these runs
        what drove it.
      </p>
      <p>
        Bigger models did save memory. At 4 bits, the 14B peaked at 19.5 GB instead of 31.8, and the 32B at 28.4 GB
        instead of 65.4. Both paid for it in speed: the 32B dropped from 30 tokens per second to 4.9.
      </p>
      <p>
        So quantising is a trade, and its price depends on the method and the software running it. On my phone app the
        same idea works well, because <a href="https://github.com/VedantJadhav701/Edge-AI">llama.cpp</a> has kernels
        written for low-bit weights.
      </p>

      <h2 id="context" tabIndex={-1}>Long prompts cost speed before memory</h2>
      <p>
        Taking the 7B model from a 512-token prompt to 8,192 tokens added only 1.5 GB, from 18.4 to 19.9. Speed fell by a
        third, from 66.8 tokens per second to 43.8. If you plan only for memory, long prompts will surprise you.
      </p>

      <h2 id="tool" tabIndex={-1}>Turning the runs into a tool</h2>
      <p>
        A table of runs only helps if your setup is in it. So I trained small models to predict peak memory and speed for
        setups I hadn’t measured, tested on configurations held out of training.
      </p>
      <p>
        The rule I care about most is that the app never passes off a guess as a measurement. Every number is marked as
        measured, estimated or interpolated. It also reads your own GPU, memory and processor, and plans around those.
      </p>

      <h2 id="limits" tabIndex={-1}>What this data can’t tell you</h2>
      <p>
        This is one GPU, one model family and one way of quantising. Treat the numbers as true of this setup, not as laws.
        More models, more GPUs, larger batches and repeated runs would all make it stronger, and that is what I plan to
        add next.
      </p>

      <h2 id="links" tabIndex={-1}>Links</h2>
      <ul>
        <li><a href="https://amd-llm-lab.vercel.app">Try AMD LLM Lab</a></li>
        <li><a href="https://github.com/VedantJadhav701/AMD_LLM_LAB">Code and the full dataset</a></li>
        <li><a href="https://vedantjadhav.hashnode.dev/amd-llm-lab">The original version of this article on Hashnode</a></li>
      </ul>
      <p className="meta">AMD LLM Lab is an independent project, not an official AMD product.</p>
    </>
  );
}
