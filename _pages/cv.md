---
layout: archive
title: "CV"
permalink: /cv/
redirect_from:
  - /resume
---

{% comment %} Position and profile links come from `author` in _config.yml. {% endcomment %}

## Current position

* {{ site.author.bio }}, [{{ site.author.employer }}]({{ site.author.employer_uri }})

## Publications

{% for post in site.publications reversed %}
* {{ post.citation }}{% if post.link %} [DOI]({{ post.link }}){% endif %}
{%- endfor %}

Also on:

* [DBLP]({{ site.author.dblp }})
* [ORCID]({{ site.author.orcid }})
