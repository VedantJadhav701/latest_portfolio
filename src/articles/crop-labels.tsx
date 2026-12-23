import BarChart from '@/components/BarChart';

// All figures: AgriEdge-VLM-Project-Status.md and FULL_SYSTEM_ACCURACY_REPORT.md
// in the AgriEdge-AI repository.
export default function CropLabels() {
  return (
    <>
      <p>
        AgriEdge AI is an Android app that looks at a photo of a leaf, names the disease and explains what to do. It has
        to work in a field with no signal, so everything runs on the phone.
      </p>
      <p>
        The first version was wrong more often than it was right. This is how I fixed it, and the fix was not a bigger
        model.
      </p>

      <h2 id="split" tabIndex={-1}>Two small models instead of one big one</h2>
      <p>
        I started from <a href="https://arxiv.org/abs/2603.16934">AgriChat</a>, a 7B model that can look at a plant and
        talk about it. It is far too big for a phone. My target was 200 to 350 MB for everything.
      </p>
      <p>
        So I split the job. A vision classifier, built on SigLIP, answers “what is this?” A small language model,
        SmolLM2 360M, turns that answer into advice a farmer can read. The language model never diagnoses anything. That
        keeps both halves small, and it means one part is responsible for being right.
      </p>

      <h2 id="first-try" tabIndex={-1}>The first try: 40%</h2>
      <p>
        I needed labelled photos. The quick route was to show 1,000 images to the big model and pull the crop and the
        disease out of its written answers by matching keywords.
      </p>
      <p>
        Only about 48% of the answers gave me a label I could use, and those were noisy. The classifier learned to name
        the crop 90% of the time, but got the disease right just 40% of the time. Nobody should treat a crop based on
        that.
      </p>

      <h2 id="labels" tabIndex={-1}>Fixing the labels</h2>
      <p>
        The better labels had been there from the start. The public datasets I was using sort their photos into folders,
        and the folder names say what is in them. I threw out the keyword matching and used the folders.
      </p>
      <p>
        I also narrowed the data to 18 datasets that matter in India, covering 17 crops such as rice, tomato, chilli,
        coconut and tea. That gave me 29,849 photos in 103 classes. The vision backbone, and how much of it I trained, stayed the
        same.
      </p>
      <figure>
        <BarChart
          title="Disease accuracy of the 8-bit model"
          max={100}
          bars={[
            { label: 'Keyword labels', value: 39.8, text: '39.8%' },
            { label: 'Folder labels', value: 88.8, text: '88.8%' },
          ]}
        />
        <figcaption>
          The second model was tested on 600 photos it had not seen. The two versions use different class lists, so read
          this as before and after, not as a controlled test.
        </figcaption>
      </figure>
      <p>
        Clean labels also let me use far more photos, because I no longer lost half of them to failed matches. I can’t
        separate those two effects. I can say that neither needed a larger model.
      </p>

      <h2 id="quantising" tabIndex={-1}>Shrinking it for a phone</h2>
      <p>
        At full precision the classifier was 372 MB, over budget on its own. Quantising it to 8 bits brought it to 100
        MB and cut the time per photo from 187 to 142 milliseconds on a CPU. The small model agreed with the full one on
        93% of photos.
      </p>
      <p>
        It wasn’t free. On those 600 photos, accuracy went from 92.8% to 88.8%. A later run over all 4,476 validation
        photos measured 92.5% for the 8-bit model.
      </p>
      <p>
        With the language model at 4 bits and 271 MB, the pair comes to about 371 MB. That is slightly over my target,
        and small enough to ship.
      </p>

      <h2 id="broke" tabIndex={-1}>What broke along the way</h2>
      <ul>
        <li>
          <strong>Every image was “missing”.</strong> The annotation paths had folders that didn’t exist on disk. After
          that fix, some files were still missing because <code>.jpg</code> and <code>.JPG</code> are different names on
          Linux.
        </li>
        <li>
          <strong>The disk filled up halfway.</strong> I was copying every dataset. Linking to the originals fixed it, and
          then my file search returned nothing, because it doesn’t follow links by default.
        </li>
        <li>
          <strong>The loss went to NaN at once.</strong> I had cast the whole vision model to 16-bit and it overflowed.
          Mixed precision with loss scaling fixed it.
        </li>
        <li>
          <strong>The 7B teacher crashed the notebook.</strong> At 16 bits it left no room on two 15 GB GPUs. At 4 bits it
          loaded.
        </li>
      </ul>

      <h2 id="limits" tabIndex={-1}>Where it is still weak</h2>
      <figure>
        <BarChart
          title="F1 score by crop"
          max={100}
          bars={[
            { label: 'Jamun', value: 100, text: '100%' },
            { label: 'Citrus', value: 99.6, text: '99.6%' },
            { label: 'Black gram', value: 99.3, text: '99.3%' },
            { label: 'Papaya', value: 82.7, text: '82.7%' },
            { label: 'Rice', value: 80.5, text: '80.5%' },
            { label: 'Guava', value: 49.4, text: '49.4%' },
          ]}
        />
        <figcaption>The three best and three worst of 17 crops. Guava had only 45 test photos.</figcaption>
      </figure>
      <p>
        One average hides a lot. Guava is close to unusable, and rice, the crop with the most classes, is well behind the
        leaders.
      </p>
      <p>
        The photos are also cleaner than real life. Most come from curated datasets, so I expect lower accuracy on a
        blurry photo taken in bad light. And if the classifier is wrong, the explanation will be confidently wrong too.
        It should be treated as a suggestion, not a diagnosis.
      </p>
      <p>
        What I’d tell myself at the start: look hard at the labels before you touch the model. It is the cheapest
        improvement you will get.
      </p>

      <h2 id="links" tabIndex={-1}>Links</h2>
      <ul>
        <li><a href="https://github.com/VedantJadhav701/AgriEdge-AI">AgriEdge AI on GitHub</a></li>
        <li><a href="https://github.com/VedantJadhav701/AgriEdge-AI/blob/main/FULL_SYSTEM_ACCURACY_REPORT.md">Accuracy for all 103 classes</a></li>
      </ul>
    </>
  );
}
