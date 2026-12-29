---
permalink: /
title: "About me"
redirect_from:
  - /about/
  - /about.html
---

I am a cybersecurity researcher at [{{ site.author.employer }}]({{ site.author.employer_uri }}), working on malware
detection for Windows, Linux and Android. I combine reverse engineering, network traffic analysis and machine
learning to detect malicious software, both from its code and from its behavior on the network.

I have also worked on reducing alert fatigue in security operations centers.

## Recent publications

{% assign recent = site.publications | reverse %}
{%- for post in recent limit:3 %}
* [{{ post.title }}]({{ post.url }}), *{{ post.venue }}*, {{ post.date | date: "%Y" }}
{%- endfor %}

See [all publications](/publications/), the [student theses I supervise](/supervision/) or my [CV](/cv/).
