# Writing rules

These rules tell you how to write the text for the documentation site.

The rules use ASD-STE100 Simplified Technical English, Issue 9 (2025-01-15), as a guide. ASD owns the copyright and the trademark of that specification. This file is a short summary in our words, for this project only. It is not a copy of the specification and it does not replace it. Do not put the specification, or its dictionary, in this repository.

Say that the text is "guided by" Simplified Technical English. Do not say that the text is "written in" it or "complies with" it.

## 1. Where the rules apply

| Text | Voice |
|---|---|
| Component, token, utility and layout pages | These rules |
| Guideline pages, which include `conventions.md` | These rules |
| `@summary` and `data-description` text in the example files | These rules |
| Usage guidance and accessibility notes | These rules |
| Welcome page and Story section | Everyday voice. Refer to section 9 |

## 2. Two types of text

Each sentence is one of two types. The type sets the limits.

| Type | Function | Maximum length | Verb form |
|---|---|---|---|
| Procedure | Tells the reader to do something | 20 words | Command form |
| Description | Gives information | 25 words | Not the command form |

## 3. Sentences

- Write one instruction in each sentence. You can write two only when the actions occur at the same time.
- If there is a condition, write the condition first. Then write a comma, and then the command.
  - Write: "If the button has only an icon, add an `aria-label`."
  - Do not write: "Add an `aria-label` if the button has only an icon."
- Give only one subject in each sentence of a description.
- Do not omit words to make a sentence shorter. Keep the subject, the verb and the articles (the, a, an).
- Do not use contractions. Write "do not", not "don't".
- Use the word "that" after verbs such as "make sure" and "show".
- Use a vertical list when a sentence has three or more parallel items.
- Connect related sentences with these words: and, but, then, thus, as a result.

## 4. Paragraphs

- Start each paragraph with a sentence that gives the topic.
- Give only one topic in each paragraph.
- Write a maximum of six sentences in each paragraph.
- Give information gradually. Put the most general fact first.

## 5. Verbs

- Use only these forms: the infinitive, the command form, the simple present, the simple past, the simple future, and the past participle as an adjective.
  - Write: "The modal closes." Do not write: "The modal is closing" or "The modal has closed."
- Use the active voice. In a description, you can use the passive voice only when the agent is not known.
  - Write: "The class removes the border." Do not write: "The border is removed by the class."
- Do not use the "-ing" form of a verb. The exception is a technical name, for example "loading spinner".
- Use a verb to describe an action, not a noun.
  - Write: "The utility centers the text." Do not write: "The utility does the centering of the text."
- Do not use phrasal verbs. Write "remove", not "take out".

## 6. Words

- Use simple words that have one meaning. Use each word with the same meaning each time.
- Use one name for one thing. Do not use a different name for the same thing on a different page.
- Do not use slang or jargon.
- Do not use Latin abbreviations. Write "for example", not "e.g.".
- Use American English spelling.
- Write a maximum of three words in a noun group. If a technical name is longer, write it in full one time and then use a short form.
- Use language that is neutral for gender.

### Words to replace

The specification has a dictionary of approved words. These are the replacements that this project needs most.

| Do not write | Write |
|---|---|
| ensure | make sure |
| provide | give |
| allow | let |
| should | must |
| may | can |
| need (verb) | is necessary |
| display (verb) | show |
| state (verb) | tell |

Before you use a word that is not common, find it in the dictionary of the specification. If the word is not approved, use the alternative that the dictionary gives.

### Technical names

The dictionary does not contain the names of a subject field. The specification lets a project use such names when the project keeps a list of them. This is the list for this project. Add a name here before you use it.

| Name | Meaning |
|---|---|
| token | A named design value, for example a color or a space |
| custom property | A CSS variable that holds a token |
| component | A part of the interface that has its own partial |
| block, element, modifier | The three parts of a BEM class name |
| utility | A class that starts with `u-` and does one thing |
| layout | A partial that sets the structure of a page |
| breakpoint | A width at which the layout changes |
| example | One `<section data-example>` in an example file |
| partial | One Sass file |

Technical verbs for the interface are also permitted, for example: click, tap, press, type, select, scroll, drag, open, close, enable, disable. Do not use a technical name as a verb.

## 7. Punctuation and word count

- Do not use the semicolon.
- Use a hyphen to connect words that are directly related.
- Use parentheses for a reference, an abbreviation or a short explanation.

When you count the words in a sentence, count each of these items as one word:

- A number, with or without a unit
- An abbreviation
- A class name, a token name or other code
- Quoted text
- Text in parentheses
- Words that have hyphens between them

A colon before a vertical list is the end of a sentence for the word count. Headings and labels are not included in the count of a sentence.

## 8. Notes and warnings

- Use a note only to give information. Do not put an instruction in a note.
- Start a warning with a clear command or condition. Then tell the reader the risk or the possible result.
  - Write: "Do not remove the focus outline. Keyboard users cannot find the control without it."

The specification writes its warning rules for safety. This project applies the same structure to accessibility warnings.

## 9. The everyday voice

The welcome page and the Story section do not follow sections 2 to 8. They tell a story to a reader of a portfolio, so they can use contractions, longer sentences and all tenses.

They still follow the voice of the portfolio, the résumé and the experience profile: warm, factual, confident without swagger. They do not use em dashes.

They use the first person: "I" for Ryan's work and "we" for work with the team. They do not use slogans, a third-person brand voice or the pattern "not X, but Y". Ryan approves this copy before it goes on a page, so show a draft first.

## 10. What these rules do not control

The specification does not control text format, abbreviations or units. `conventions.md` controls the names, the tokens and the format of the examples.

## 11. Checks before a commit

1. Count the words in each sentence: 20 for a procedure, 25 for a description.
2. Count the sentences in each paragraph: six is the maximum.
3. Find contractions, semicolons and Latin abbreviations.
4. Find verbs that end in "-ing", "has", "have" and "is ... by".
5. Find the words in the "Words to replace" table.
6. Make sure that each technical name is in the list.
