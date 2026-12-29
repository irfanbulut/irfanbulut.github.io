---
permalink: /
title: "About me"
redirect_from:
  - /about/
  - /about.html
---

I am a cybersecurity researcher at [{{ site.author.employer }}]({{ site.author.employer_uri }}). My work focuses on
malware detection with machine learning, from Android apps and binary executables to network traffic. I have
also worked on reducing alert fatigue in security operations centers.

## Recent publications

{% assign recent = site.publications | reverse %}
{%- for post in recent limit:3 %}
* [{{ post.title }}]({{ post.url }}), *{{ post.venue }}*, {{ post.date | date: "%Y" }}
{%- endfor %}

See [all publications](/publications/), the [student theses I supervise](/supervision/) or my [CV](/cv/).
