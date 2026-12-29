---
layout: archive
title: "Sitemap"
permalink: /sitemap/
---

There is also an [XML version](/sitemap.xml) for search engines.

## Pages

* [About me](/)
{%- for link in site.data.navigation.main %}
* [{{ link.title }}]({{ link.url }})
{%- endfor %}

## Publications
{% for post in site.publications reversed %}
* [{{ post.title }}]({{ post.url }})
{%- endfor %}

## Supervision
{% for post in site.supervision %}
* [{{ post.title }}]({{ post.url }})
{%- endfor %}
