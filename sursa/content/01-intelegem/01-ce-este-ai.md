---
title: Ce este AI și cum lucrează
description: Un model de limbaj prezice următorul cuvânt. Ce înseamnă asta pentru textele în engleză pe care le generăm pentru elevi.
---

## Un model de limbaj prezice următorul cuvânt

ChatGPT, Gemini, Claude și Copilot sunt construite pe **modele mari de limbaj** (în engleză, *large language models*, LLM). Un astfel de model a văzut miliarde de propoziții și a învățat ce urmează de obicei după ce. Când îi scrieți, calculează cel mai plauzibil cuvânt următor, apoi pe următorul, și tot așa.

Exemplu: după „My favourite season is …”, modelul vede mai multe continuări posibile, fiecare cu o probabilitate: *summer*, *autumn*, *spring*. Alege una și continuă.

> [!important] De reținut
> Modelul nu caută într-o bază de date și nu „știe” ca un om. Calculează o continuare plauzibilă. De aceea scrie fluent și, uneori, greșește cu aceeași siguranță.

## Trei etape, de la text la asistent

1. **Pre-antrenarea.** Modelul citește un volum uriaș de text, mai ales în engleză, și învață tiparele limbii.
2. **Ajustarea.** Oameni evaluează răspunsuri și îl învață să urmeze instrucțiuni, să refuze unele cereri și să sune ca un asistent.
3. **Conversația voastră.** Prompt-ul, fișierele încărcate și tot ce ați scris înainte formează **fereastra de context**. Doar asta „vede” modelul acum.

Ce nu e în fereastra de context nu există pentru model: clasa voastră, manualul, elevii, localitatea. Le aduceți voi, în prompt.

## Ce înseamnă pentru profesorul de engleză

| Ce știm | Ce faceți |
|---|---|
| Engleza e punctul lui forte: a văzut mult mai multă engleză decât română | Cereți textele direct în engleză; ies fluente și naturale |
| Plauzibil nu înseamnă adevărat: poate inventa fapte, citate, titluri și surse | Verificați orice fapt înainte de clasă |
| Nivelul nu e garantat: cereți A2 și primiți uneori cuvinte de B2 | Cereți lista cuvintelor peste nivel și verificați-o |
| Contextul local e slab: despre Sîngerei știe puțin sau greșit | Dați voi datele locale în prompt |
| Reproduce stereotipurile din date: nume, roluri, țări | Cereți diversitate și citiți atent |
| Ce încărcați poate fi păstrat și folosit de furnizor | Nicio dată personală a elevilor |

## Abordări diferite

Nu există „AI” la singular, există feluri diferite de a-l folosi:

- **Asistenți de chat** (ChatGPT, Gemini, Claude, Copilot): generează texte, sarcini, dialoguri și feedback din ce au învățat.
- **AI ancorat în sursele voastre** (NotebookLM): răspunde doar din documentele încărcate și arată de unde a luat informația.
- **AI în unelte de colaborare** (Padlet, Canva): funcții AI în aplicații pe care le folosiți deja, cu limite în planul gratuit.
- **Voce și imagine**: citire cu voce pentru listening, conversație vocală pentru speaking, imagini pentru descriere și poveste.

Și o distincție care schimbă regulile: **AI al profesorului**, care pregătește resurse, și **AI în mâna elevului**, care cere vârsta minimă, acordul părinților și o sarcină proiectată pentru el. Detalii în [[01-intelegem/02-unelte-si-siguranta|Unelte și siguranța datelor]].

## Verifică-te

```quiz
? Un model de limbaj scrie un text despre istoria orașului Sîngerei, cu trei date și un citat. Ce faceți?
+ Verific fiecare dată și citatul într-o sursă sigură înainte să-l folosesc | Corect. Modelul produce continuări plauzibile; datele locale și citatele sunt exact locul unde inventează.
- Îl folosesc, pentru că modelele mari sunt antrenate pe tot internetul | Volumul datelor nu garantează corectitudinea, mai ales pentru un subiect local puțin documentat.
- Îl rog să confirme că datele sunt corecte | Modelul poate confirma la fel de sigur o dată greșită. Verificarea se face în afara lui.

? De ce textele generate în engleză ies, de obicei, mai naturale decât cele în română?
+ Pentru că modelul a văzut mult mai mult text în engleză | Corect. Pre-antrenarea se face mai ales pe texte în engleză.
- Pentru că engleza e o limbă mai simplă | Nu e despre limbă, e despre cantitatea de date.
