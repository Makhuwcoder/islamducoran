---
layout: default
title: "Corrections et révisions"
permalink: /corrections/
description: "Corrections et révisions publiées sur islamducoran.fr : erreurs reconnues, formulations modifiées."
---
<div class="site-main"><div class="page-body">
<h1>Corrections et révisions</h1>
<p>Une méthode d'investigation doit pouvoir être appliquée contre ses propres conclusions. Chaque correction ou révision d'une étude ou d'une traduction est donc consignée ici, avec sa date. Pour signaler une erreur, consultez le <a href="{{ '/nouveautes/' | relative_url }}">journal des nouveautés</a>.</p>
<ul class="nouv">
{% for n in site.data.nouveautes %}{% if n.type != "ajout" %}
<li class="nouv__item"><span class="nouv__date">{{ n.date | date: "%d/%m/%Y" }}</span> <span class="nouv__type nouv__type--{{ n.type }}">{{ n.type }}</span>
<a href="{{ n.url | relative_url }}">{{ n.titre }}</a>{% if n.resume %}<span class="nouv__res">{{ n.resume }}</span>{% endif %}</li>
{% endif %}{% endfor %}
</ul>
</div></div>
