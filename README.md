# Harry Potter – Fetch API

This project is about working with JavaScript and fetching data from an external API.

The page uses the [Harry Potter API](https://hp-api.onrender.com/), which provides information about characters from the Harry Potter universe.

## About the project

I wanted to create a page where users can explore Harry Potter characters and the four Hogwarts houses.

The initial idea developed from Figma exercises I had previously done as part of my studies, together with the possibilities and limitations of the available API. The final website is not an exact implementation of those earlier exercises, but the idea and visual direction grew from that work.

![Figma sketch 1](assets/figma-image/figma-image_1.png "This is the Figma exercise for an introductory page.")

![Figma sketch 2](assets/figma-image/figma-image_2.png "This is the exercise in Figma featuring a page with cards.")

The page includes:

- A landing page with a link to the main content.
- A character section where users can browse and search for characters.
- A house section where users can explore characters belonging to each Hogwarts house.
- A detail view that fetches additional information about an individual character when the user selects "Read more".
- Loading indicators while data is being fetched.

The page is built as a single-page application, so the content changes without reloading the entire page.

## API and limitations

The project uses the HP-API:

[https://hp-api.onrender.com/api/characters](https://hp-api.onrender.com/api/characters)

Additional character information is retrieved through a separate API request when the user opens a character's details.

The information and images available depend on the API. Characters without an image are not displayed in the character cards or house sections. This means that not all characters from the Harry Potter universe are necessarily included on the page.

## Technologies

- HTML
- CSS
- JavaScript
- Fetch API

## Installation

1. Clone or download this repository.
2. Open the project folder in your code editor.
3. Start the project using a local development server, for example the Live Server extension in Visual Studio Code.
4. Open the local address provided by the server in your browser.

The project fetches data from an external API and therefore requires an internet connection.

## What I learned

This project gave me more practice working with external APIs, asynchronous JavaScript, and displaying fetched data dynamically.

I also worked with filtering, search functionality, and making additional API requests to retrieve more detailed information.

## Development support

ChatGPT was used as a learning and development support throughout this project. I worked through the implementation step by step, discussed solutions, investigated errors, and received explanations of JavaScript concepts and API functionality.

The aim was not simply to generate code, but to understand the solutions and learn from the development process.

## Possible future improvements

One design idea I would like to explore further is adding a subtle frosted-glass effect behind the introductory text in the hero section. I would like to see if this could improve readability while preserving the current layout and visual style.