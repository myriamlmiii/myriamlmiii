# Darija Open Dataset · contribution log

[Translation task](https://github.com/darija-open-dataset/dataset/issues/94) · [My first submission](https://github.com/darija-open-dataset/dataset/pull/220) · [Word2Vec notebook](https://github.com/myriamlmiii/darija-word2vec-nlp/blob/main/nlp_final.ipynb)

## First 50 translations

My submission fills English translations in `ongoing/23.csv`. It retains the source sentence in Latin transcription and Arabic script. One common challenge is deciding whether a short phrase is literal or idiomatic without its surrounding conversation.

## Second batch · 11 drafts

[Review the translation commit](https://github.com/myriamlmiii/dataset/commit/161c1f3fec3bd085d6edb2dc18642b249d307876). I added English text to 11 empty cells. A CSV comparison verified that row counts and both source columns remained unchanged. The draft is on a separate branch of my fork, outside the open pull request.

## Next contributions

1. Recheck the upstream file and the open translation task before starting another batch. Skip lines already translated or claimed by a contributor.
2. Preserve punctuation and both source columns. Translate the intended meaning into natural English. Flag ambiguous context for another Darija speaker.
3. Compare the two source columns row by row, check CSV quoting and count newly filled English cells.
4. Submit one focused diff per reviewed batch and respond to maintainer feedback. Keep spelling variants available for later NLP work.

A submitted pull request is listed separately from any changes accepted upstream.
