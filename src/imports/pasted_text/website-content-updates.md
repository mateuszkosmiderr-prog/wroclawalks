Refine the current website, but do not redesign it from scratch.

I generally really like the current design, layout, structure, visual identity, typography, colours, imagery, and section order. Keep the website as close as possible to the current version. I only want the following content and technical corrections applied.

1. Contact details

Replace all placeholder contact details across the website, including the booking section and footer.

Use:

Email:
[hello@wroclawalks.com](mailto:hello@wroclawalks.com)

Instagram:
@wroclawalks

Mobile / WhatsApp:
+48 601 660 193

Where the phone number appears, label it clearly as “Mobile / WhatsApp”.

2. About the Host section

Replace the current About the Host text with the following:

About the Host

A local lens
on a European
story.

Hey! My name is Mateusz. I was born and raised in Wrocław, and I am a European Studies graduate from KU Leuven, specialising in Central and Eastern Europe and Economics.

I created this walk for people who want to understand Poland’s transformation through the city I grew up in. Wrocław is not only beautiful, it is also a tool through which it is possible to understand Polish post-war reconstruction, communism, the transition to capitalism, EU integration, memory, migration, and the everyday contradictions of modern Poland.

I did not prepare this walk as a standard sightseeing tour or a lecture. My aim is for you to understand what the city reveals about Poland: where it comes from, how it changed, and where it may be going.

Having lived in 3+ European countries and grown up around the international community here, I have a sense of what visitors may already know about Poland, and what often feels surprising or familiar compared with Western countries. The walk combines historical context with personal, strange, and sometimes funny stories passed down through my family, which has seen it all through its ties with the city.

Keep the existing visual layout of the About section, including the credibility cards, but update them if needed so they still fit the new wording.

Suggested cards:
European Studies

Degree

Wrocław native, 3+ countries

Background

CEE and Economics

Focus

Polish and English

Languages

3. Tour duration

Change the tour duration globally from 2 hours to 3 hours.

Where appropriate, add that an extension is possible.

Use wording such as:
3 hours

Duration

Extension possible

Optional

In the booking or route section, add a short line:
The walk lasts around 3 hours, with the possibility of an extension depending on the group’s interests and schedule.

4. Route and Format correction

In the sixth route point, change:

University district

to:

University

Also change the description so it says:

Student migration and Wrocław as one of the intellectual capitals of Poland.

Do not say “the intellectual capital”. Use “one of the intellectual capitals of Poland”.

5. Designed for section

In the “Designed for” list, replace:

Historians, economists, and political scientists

with:

International corporate visitors and business teams

Also change:

Journalists, researchers, and academics

to:

Journalists and researchers

Keep the rest of the section as it is.

6. Meeting point

Change the meeting point globally from Market Square to:

Ostrów Tumski

If there is any short route or practical information section, make sure it says:

Meeting point

Ostrów Tumski

7. Enquiry Form

In the Enquiry Form, add a field for the nature of the visit.

Suggested label:

Nature of the visit

Suggested placeholder:

Curious visitor, rediscovering heritage, corporate or business team, academic research, family visit, other context

The form should include at least:

* Your name
* Email address
* Preferred date
* Group size
* Nature of the visit
* Any questions or context

8. Pricing note

Add a short note somewhere near the booking form or booking section:

Pricing is provided after the enquiry, depending on group size, format, and any requested extension.

Keep this wording subtle and professional. Do not make price the visual focus.

9. Footer flag colours

In the footer, next to “THROUGH WROCŁAW”, there is a small flag icon or colour mark currently using black and red. Change this to white and red, matching the Polish flag colour logic.

10. Formspree integration

The website is a React/Vite project hosted through Cloudflare Pages. Use the React integration approach for Formspree.

I have created a Formspree form with this endpoint:

https://formspree.io/f/mykabdrr

Use form ID:

mykabdrr

Install and use:

npm install @formspree/react

Then integrate the enquiry form using:

import { useForm, ValidationError } from '@formspree/react';

The form should submit through Formspree and include the fields:

* name
* email
* preferredDate
* groupSize
* visitNature
* message

Use a success state after submission, for example:
Thank you. Your enquiry has been sent.

Use a submitting state on the button, for example:
Sending...

Use a normal default button state:
Send Enquiry

Make sure the form works on the deployed React/Vite website and does not require a backend server.

11. Preserve current design

Do not change the overall design direction. Keep the existing visual style:

* black-and-white Wrocław imagery
* white, black, grey, and Polish red palette
* strong editorial typography
* premium walking experience feel
* clear section hierarchy
* modern Polish heritage and public-policy/economics aesthetic

Do not make the website more generic, touristy, colourful, or decorative. The current design is mostly correct. Only apply the content, contact, duration, route, meeting point, form, footer flag, and Formspree integration updates listed above.
