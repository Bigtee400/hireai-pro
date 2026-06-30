<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>HireAI Pro — AI Cover Letters That Get You Hired</title>
<style>
  :root {
    --bg: #0c0a08;
    --bg-soft: #16130f;
    --gold: #d4af37;
    --gold-soft: #f0d98c;
    --cream: #f4ecd8;
    --muted: #a89c87;
    --line: #2b261e;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--bg);
    color: var(--cream);
    font-family: 'Georgia', 'Times New Roman', serif;
    line-height: 1.6;
  }
  .wrap { max-width: 720px; margin: 0 auto; padding: 0 20px; }

  header.hero {
    padding: 64px 20px 48px;
    text-align: center;
    border-bottom: 1px solid var(--line);
  }
  .eyebrow {
    font-family: 'Courier New', monospace;
    letter-spacing: 3px;
    font-size: 12px;
    color: var(--gold);
    text-transform: uppercase;
  }
  h1 {
    font-size: 42px;
    margin: 16px 0;
    color: var(--gold-soft);
    font-weight: 400;
  }
  #typewriter {
    font-family: 'Courier New', monospace;
    font-size: 16px;
    color: var(--muted);
    min-height: 24px;
    border-right: 2px solid var(--gold);
    display: inline-block;
    padding-right: 4px;
  }
  .sub { color: var(--muted); margin-top: 20px; font-size: 16px; max-width: 480px; margin-left: auto; margin-right: auto; }

  section { padding: 48px 20px; border-bottom: 1px solid var(--line); }
  h2 {
    color: var(--gold-soft);
    font-size: 26px;
    font-weight: 400;
    margin-bottom: 24px;
    text-align: center;
  }

  /* Tool */
  label { display: block; font-size: 13px; color: var(--muted); margin: 16px 0 6px; font-family: 'Courier New', monospace; letter-spacing: 1px; text-transform: uppercase; }
  textarea, select {
    width: 100%;
    background: var(--bg-soft);
    border: 1px solid var(--line);
    color: var(--cream);
    padding: 12px;
    font-family: inherit;
    font-size: 15px;
    border-radius: 4px;
    resize: vertical;
  }
  textarea { min-height: 110px; }
  button.primary {
    margin-top: 20px;
    width: 100%;
    background: linear-gradient(135deg, var(--gold), #b8862e);
    color: #1a1207;
    border: none;
    padding: 14px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 4px;
    cursor: pointer;
    font-family: 'Georgia', serif;
    letter-spacing: 0.5px;
  }
  button.primary:disabled { opacity: 0.6; cursor: wait; }
  #result {
    margin-top: 24px;
    background: var(--bg-soft);
    border: 1px solid var(--line);
    border-left: 3px solid var(--gold);
    padding: 18px;
    white-space: pre-wrap;
    font-size: 15px;
    display: none;
    border-radius: 4px;
  }
  #errorBox {
    margin-top: 16px;
    color: #e0a0a0;
    font-size: 14px;
    display: none;
  }

  /* Pricing */
  .pricing { display: flex; flex-direction: column; gap: 16px; }
  .tier {
    border: 1px solid var(--line);
    border-radius: 6px;
    padding: 24px;
    text-align: center;
  }
  .tier.featured { border-color: var(--gold); background: var(--bg-soft); }
  .tier h3 { color: var(--gold-soft); font-weight: 400; font-size: 20px; }
  .price { font-size: 36px; color: var(--gold); margin: 10px 0; }
  .price span { font-size: 14px; color: var(--muted); }
  .tier ul { list-style: none; margin: 16px 0; color: var(--muted); font-size: 14px; }
  .tier li { margin: 6px 0; }
  a.buy {
    display: inline-block;
    margin-top: 12px;
    background: var(--gold);
    color: #1a1207;
    padding: 12px 28px;
    border-radius: 4px;
    text-decoration: none;
    font-weight: bold;
  }

  .testimonial { font-style: italic; color: var(--muted); text-align: center; margin: 12px 0; font-size: 15px; }
  .testimonial b { color: var(--gold-soft); font-style: normal; }

  footer { text-align: center; padding: 32px 20px; color: var(--muted); font-size: 13px; }
</style>
</head>
<body>

<header class="hero">
  <div class="eyebrow">HireAI Pro</div>
  <h1>Your Next Job Starts<br/>With a Better Letter</h1>
  <div id="typewriter"></div>
  <p class="sub">AI-crafted cover letters and resumes, tailored to the exact job you want — ready in under a minute.</p>
</header>

<section id="tool">
  <h2>Try It Now</h2>
  <div class="wrap">
    <label for="resume">Paste your resume</label>
    <textarea id="resume" placeholder="Paste your resume text here..."></textarea>

    <label for="jobDescription">Paste the job description</label>
    <textarea id="jobDescription" placeholder="Paste the job posting here..."></textarea>

    <label for="tone">Tone</label>
    <select id="tone">
      <option value="professional">Professional</option>
      <option value="confident">Confident</option>
      <option value="warm">Warm & personable</option>
      <option value="concise">Concise & direct</option>
    </select>

    <button class="primary" id="generateBtn">Generate Cover Letter</button>
    <div id="errorBox"></div>
    <div id="result"></div>
  </div>
</section>

<section id="pricing">
  <h2>Pricing</h2>
  <div class="wrap pricing">
    <div class="tier">
      <h3>Cover Letter Rewrite</h3>
      <div class="price">$29</div>
      <ul>
        <li>One tailored cover letter</li>
        <li>Matched to your target job</li>
        <li>Delivered in minutes</li>
      </ul>
      <a class="buy" href="#" id="link-29">Get Started</a>
    </div>
    <div class="tier featured">
      <h3>Full Package</h3>
      <div class="price">$79</div>
      <ul>
        <li>Tailored cover letter</li>
        <li>Full resume rewrite</li>
        <li>Priority delivery</li>
      </ul>
      <a class="buy" href="#" id="link-79">Get Started</a>
    </div>
  </div>
</section>

<section id="testimonials">
  <h2>What People Are Saying</h2>
  <div class="wrap">
    <p class="testimonial">"Landed three interviews in a week after using this." <b>— J.R.</b></p>
    <p class="testimonial">"Way better than the templates I was using." <b>— M.K.</b></p>
    <p class="testimonial">"Worth every penny — saved me hours." <b>— A.T.</b></p>
  </div>
</section>

<footer>
  &copy; 2026 HireAI Pro. All rights reserved.
</footer>

<script>
  // Typewriter
  const phrases = [
    "Tailored to the job description...",
    "Written in your voice...",
    "Ready in under 60 seconds...",
  ];
  const tw = document.getElementById('typewriter');
  let pIndex = 0, cIndex = 0, deleting = false;
  function tick() {
    const phrase = phrases[pIndex];
    if (!deleting) {
      cIndex++;
      tw.textContent = phrase.slice(0, cIndex);
      if (cIndex === phrase.length) { deleting = true; setTimeout(tick, 1400); return; }
    } else {
      cIndex--;
      tw.textContent = phrase.slice(0, cIndex);
      if (cIndex === 0) { deleting = false; pIndex = (pIndex + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? 30 : 60);
  }
  tick();

  // Stripe payment links — replace these with your real Stripe Payment Links
  document.getElementById('link-29').href = "https://buy.stripe.com/REPLACE_WITH_29_LINK";
  document.getElementById('link-79').href = "https://buy.stripe.com/REPLACE_WITH_79_LINK";

  // Cover letter generator
  const btn = document.getElementById('generateBtn');
  const resultBox = document.getElementById('result');
  const errorBox = document.getElementById('errorBox');

  btn.addEventListener('click', async () => {
    const resume = document.getElementById('resume').value.trim();
    const jobDescription = document.getElementById('jobDescription').value.trim();
    const tone = document.getElementById('tone').value;

    errorBox.style.display = 'none';
    resultBox.style.display = 'none';

    if (!resume || !jobDescription) {
      errorBox.textContent = "Please paste both your resume and the job description.";
      errorBox.style.display = 'block';
      return;
    }

    btn.disabled = true;
    btn.textContent = "Generating...";

    try {
      const res = await fetch('/api/generate-cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume, jobDescription, tone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      resultBox.textContent = data.coverLetter;
      resultBox.style.display = 'block';
    } catch (err) {
      errorBox.textContent = "Something went wrong: " + err.message;
      errorBox.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = "Generate Cover Letter";
    }
  });
</script>

</body>
</html>
