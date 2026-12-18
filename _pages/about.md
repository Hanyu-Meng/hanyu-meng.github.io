---
layout: academic
permalink: /
header:
  image: hanyu-meng.webp
redirect_from:
  - /about/
  - /about.html
selected: [biear, foa-journal, pawchorale, binaural]
---
<section id="about" class="intro" aria-labelledby="name">
  <div class="identity">
    <h1 id="name">{{ site.author.name }}</h1>
    <p class="where"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>{{ site.author.location }}</p>
  </div>
  <div class="portrait">
    <img src="{{ '/images/hanyu-meng.webp' | relative_url }}" alt="Hanyu Meng" width="800" height="808" fetchpriority="high">
  </div>
  <div class="bio">
    <p>I am a researcher working at the intersection of <strong>audio signal processing</strong>, <strong>multimodal AI</strong> and <strong>music technology</strong>. I received my Ph.D. in Electrical Engineering from <a href="#education">UNSW Sydney</a>, where I developed <a href="{{ '/thesis/' | relative_url }}">bio-inspired models for machine hearing</a>.</p>
    <p>My research focuses on spatial audio, speech enhancement and target speaker extraction. Our <a href="#biear">BiEAR</a> study showed that adaptive binaural filtering improves speaker localisation in previously unseen rooms. I also work on <a href="{{ '/publications/#matchcut' | relative_url }}">audio-visual retrieval</a> and <a href="{{ '/publications/#choral' | relative_url }}">automatic music transcription</a>.</p>
    <p>I have published <a href="{{ '/publications/' | relative_url }}">five first-author papers</a> across <strong>Interspeech</strong> and <strong>ICASSP</strong>, with additional work at <strong>ACM Multimedia</strong> and <strong>ISMIR</strong>. I received the <a href="#awards">2026 ASSTA New Researcher Award</a> and served as a <a href="#reviewer">reviewer for AAAI 2026</a>.</p>
    {% include academic-links.html %}
  </div>
</section>

<section id="news" class="block news" aria-labelledby="news-heading">
  <h2 id="news-heading">News</h2>
  <ul>
    {% for item in site.data.news %}
      <li>
        <time datetime="{{ item.month }}">{{ item.month | append: '-01' | date: '%b %Y' }}</time>
        {{ item.text | markdownify }}
      </li>
    {% endfor %}
  </ul>
</section>

<section class="block featured" id="publications">
  <div class="section-title">
    <h2>Selected publications</h2>
    <a class="more" href="{{ '/publications/' | relative_url }}">View all {{ site.data.papers | size }} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
  </div>
  {% for key in page.selected %}
    {% assign work = site.data.papers | where: 'id', key | first %}
    {% include paper.html paper=work %}
  {% endfor %}
  <a class="more browse" href="{{ '/publications/' | relative_url }}">All publications and preprints <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
</section>

<section class="block" id="experience">
  <h2>Experience</h2>
  {% for job in site.data.experience %}
    <article class="position">
      <div class="org"><img src="{{ job.logo | prepend: '/images/logos/' | relative_url }}" alt="" loading="lazy"></div>
      <div class="position-info">
        <div class="row"><h3>{{ job.org | escape }}</h3><span class="dates">{{ job.dates }}</span></div>
        <p class="subhead"><strong>{{ job.role | escape }}</strong> <span>{{ job.location }}</span></p>
        {% if job.text %}<p>{{ job.text }}</p>{% endif %}
        {% if job.mentors %}<p class="mentor">{% if job.mentors contains ' and ' %}Mentors{% else %}Mentor{% endif %} · {{ job.mentors }}</p>{% endif %}
        {% for id in job.papers %}
          {% assign related = site.data.papers | where: 'id', id | first %}
          <a class="related" href="{{ '/publications/#' | append: id | relative_url }}">{{ related.tag }} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        {% endfor %}
      </div>
    </article>
  {% endfor %}
</section>

<section class="block" id="education">
  <h2>Education</h2>
  <article class="position">
    <div class="org"><img src="{{ '/images/logos/unsw-sydney.png' | relative_url }}" alt="" loading="lazy"></div>
    <div class="position-info">
      <div class="row"><h3>Ph.D. in Electrical Engineering <span>(Audio Signal Processing)</span></h3><span class="dates">Jun 2022 – Sep 2026</span></div>
      <p class="subhead">University of New South Wales (UNSW), Sydney</p>
      <p>Supervisors · Prof. Eliathamby Ambikairajah and A/Prof. Vidhyasaharan Sethu</p>
      {% assign dissertation = site.data.papers | where: "id", "thesis" | first %}
      <p class="thesis-title"><a href="{{ '/thesis/' | relative_url }}">{{ dissertation.title }}</a></p>
      {% include paper-actions.html work=dissertation %}
    </div>
  </article>
  <article class="position">
    <div class="org"><img src="{{ '/images/logos/unsw-sydney.png' | relative_url }}" alt="" loading="lazy"></div>
    <div class="position-info">
      <div class="row"><h3>Bachelor of Engineering (Honours) in Telecommunications</h3><span class="dates">Jul 2018 – May 2022</span></div>
      <p class="subhead">University of New South Wales (UNSW), Sydney</p>
      <p>First Class Honours · WAM 85.77/100 (top 1%)</p>
      <p>Honours thesis · <em>Singing Voice Separation by Embedding Accompaniment Repetitive Features into the Deep Neural Network</em></p>
      <p class="mentor">Supervisor · A/Prof. Vidhyasaharan Sethu</p>
    </div>
  </article>
</section>

<section class="block" id="awards">
  <h2>Awards</h2>
  {% assign by_year = site.data.awards | group_by: "year" %}
  {% for group in by_year %}
    <div class="award-year"><h3>{{ group.name }}</h3><ul>{% for item in group.items %}<li>{{ item.name | escape }}</li>{% endfor %}</ul></div>
  {% endfor %}
</section>

<div id="service" class="block service">
  <section id="teaching">
    <h2>Teaching</h2>
    <p>School of Electrical Engineering and Telecommunications, UNSW Sydney</p>
    <h3>Lab Demonstrator</h3>
    <p class="dates">Feb 2021 – Dec 2024</p>
    <p>I taught signal processing labs for ELEC2134, TELE3113, ELEC4622, ELEC3104 and ELEC9123.</p>
    <h3>Marker</h3>
    <p class="dates">May 2022 – Dec 2024</p>
    <p>I assessed exams, lab reports and projects for TELE3113, ELEC3104 and ELEC1111.</p>
  </section>
  <section id="reviewer">
    <h2>Academic service</h2>
    <h3>Journal reviewer</h3>
    <p>IEEE Transactions on Audio, Speech and Language Processing (2026)</p>
    <p>IEEE Transactions on Affective Computing (2024)</p>
    <h3>Conference and workshop reviewer</h3>
    <p>ICASSP and Interspeech (2025–present), ISMIR, AAAI and IEEE Spoken Language Technology Workshop (2026)</p>
    <h3>Volunteer</h3>
    <p>ISMIR 2024 · Online volunteer</p>
  </section>
</div>

<section class="block contact" id="contact">
  <h2>Contact</h2>
  <div class="contact-row">
    <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
  </div>
  <div id="cv">{% include academic-links.html %}</div>
</section>
