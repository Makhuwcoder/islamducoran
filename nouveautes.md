---
layout: default
title: "Nouveautés"
permalink: /nouveautes/
description: "Journal des ajouts, corrections et modifications d'islamducoran.fr."
---
<div class="site-main"><div class="page-body">
<h1>Nouveautés</h1>
<p>Chaque ajout, correction ou modification notable est consigné ici. <a href="{{ '/nouveautes.xml' | relative_url }}">Flux RSS</a></p>
<ul class="nouv">
{% for n in site.data.nouveautes %}
<li class="nouv__item"><span class="nouv__date">{{ n.date | date: "%d/%m/%Y" }}</span> <span class="nouv__type nouv__type--{{ n.type }}">{{ n.type }}</span>
<a href="{{ n.url | relative_url }}">{{ n.titre }}</a>{% if n.resume %}<span class="nouv__res">{{ n.resume }}</span>{% endif %}</li>
{% endfor %}
</ul>
</div></div>
