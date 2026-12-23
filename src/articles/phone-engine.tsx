import BarChart from '@/components/BarChart';

const REPO = 'https://github.com/VedantJadhav701/Mobile-inference-engine';
const RESULTS = `${REPO}/blob/HEAD/bench/results`;

// All figures: bench/results in the Mobile-inference-engine repository.
export default function PhoneEngine() {
  return (
    <>
      <p>
        I’m writing an engine in C++ that runs small language models offline on budget Android phones. I didn’t start it
        to win a speed race. I wanted a model that keeps working when the phone is busy, warm or short of memory.
      </p>

      <h2 id="setup" tabIndex={-1}>What I tested on</h2>
      <p>
        A Moto G54, with two fast processor cores and six slow ones. The model is Qwen2.5 1.5B at 4 bits, a 937 MB file.
        I compared against llama.cpp, which is very good and is what my <a href="https://github.com/VedantJadhav701/Edge-AI">Edge AI</a>{' '}
        app uses.
      </p>

      <h2 id="twice" tabIndex={-1}>The model was in memory twice</h2>
      <p>
        To run fast on a phone’s processor, llama.cpp rearranges the weights when it loads them and keeps that copy in
        the app’s private memory. The original file stays mapped as well. So a 937 MB model used 1,031 MB of private
        memory, plus about 900 MB of file pages.
      </p>
      <p>
        The difference matters. Android can drop file pages and read them again later. It can’t do that with private
        memory, and that is what it counts when it picks an app to close.
      </p>
      <p>
        You can switch the rearranging off. Private memory falls to 126 MB, but prompts are then read at half the speed:
        16 tokens per second instead of 33. I wanted both.
      </p>

      <h2 id="file" tabIndex={-1}>Do the work once, in the file</h2>
      <p>
        So I moved that step out of the app. A small tool rearranges the weights once and saves them. The engine then
        maps the file and uses it as it is, with no second copy. No weight changes, only the order.
      </p>
      <figure>
        <div className="chart-pair">
          <BarChart
            title="Private memory, MB"
            bars={[
              { label: 'My engine', value: 95 },
              { label: 'llama.cpp', value: 1031, text: '1,031' },
            ]}
          />
          <BarChart
            title="Writing, tokens per second"
            bars={[
              { label: 'My engine', value: 10.2 },
              { label: 'llama.cpp', value: 10.3 },
            ]}
          />
        </div>
        <figcaption>
          llama.cpp on its default settings. Speeds were measured back to back with 2 threads. Its memory comes from a
          4-thread run, which changes private memory very little.
        </figcaption>
      </figure>

      <h2 id="ceiling" tabIndex={-1}>Why neither one writes faster</h2>
      <p>
        To write one token, the phone reads every weight once. Its two fast cores can read 13.7 GB per second, and that
        is already all its memory can deliver. Divide by the size of the model and the ceiling is about 14.6 tokens per
        second. Both engines reach roughly 70% of it.
      </p>
      <p>Past that point, cleverer arithmetic barely helps. Smaller weights do.</p>

      <h2 id="background" tabIndex={-1}>Android quietly takes a core away</h2>
      <p>
        With a smaller model, Qwen2.5 0.5B, the engine wrote about 24 tokens per second on screen. When I switched to
        another app, it dropped to about 7. The phone wasn’t hot, and Android reported nothing.
      </p>
      <p>
        Android had taken away one of the two fast cores. My second thread landed on a slow core, and the fast one spent
        its time waiting for it. Now the engine checks which cores it may use before each step, and moves to the fastest
        ones left.
      </p>
      <figure>
        <BarChart
          title="Writing in the background, tokens per second"
          bars={[
            { label: 'Before', value: 7.35, text: '7.4' },
            { label: 'After', value: 15.5 },
          ]}
        />
        <figcaption>Qwen2.5 0.5B. One fast core on its own manages about 16, so there is little left to gain.</figcaption>
      </figure>

      <h2 id="quality" tabIndex={-1}>Checking that it still gives the right answers</h2>
      <p>
        A fast engine that is slightly wrong is easy to write. So there is also a slow, exact version, and its answers
        match Hugging Face word for word in my tests. I check the fast version against that one.
      </p>
      <p>
        On 5,100 tokens of Wikipedia text, the fast version’s perplexity, a measure of how surprised a model is by real
        text, is 0.16% worse than the exact one. The two pick the same next token 97.9% of the time.
      </p>

      <h2 id="limits" tabIndex={-1}>What isn’t done</h2>
      <ul>
        <li>
          <strong>Reading prompts is slower.</strong> A 512-token prompt runs at 25.9 tokens per second, against 29.1 for
          llama.cpp. That is 11% behind.
        </li>
        <li>
          <strong>I haven’t proved the point of it yet.</strong> Less private memory should mean Android closes the app
          less often. I still have to run that test in a real app.
        </li>
        <li>
          <strong>It is one phone.</strong> Speeds also drift by 5 to 10% as it warms up. Other phones will behave
          differently.
        </li>
      </ul>

      <h2 id="links" tabIndex={-1}>Links</h2>
      <ul>
        <li><a href={REPO}>Code on GitHub</a></li>
        <li><a href={`${RESULTS}/2026-12-15_phase2_qwen1.5b_q4_0.md`}>Speed and memory results</a></li>
        <li><a href={`${RESULTS}/2026-12-16_cpu_governor.md`}>Background results</a></li>
        <li><a href={`${RESULTS}/2026-12-15_quality_perplexity.md`}>Quality results</a></li>
      </ul>
    </>
  );
}
