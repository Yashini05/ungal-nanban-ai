# Nanban Scheme Compass

Build a complete, responsive, mobile-first web application named Ungal Nanban AI (உங்கள் நண்பன் AI).

Ungal Nanban AI (உங்கள் நண்பன் AI) is a fully voice-first, AI-powered government assistance and financial guidance platform designed primarily for people in Tamil Nadu, India.

The entire user experience is centred around voice interaction, allowing people to access government schemes, scholarships, financial assistance, government-backed savings and investment schemes, business loans and agricultural support through natural conversations.

Users can simply speak to Ungal Nanban AI in Tamil, English, Tanglish or naturally mixed Tamil-English to explain what they need. The AI understands their requests, asks relevant follow-up questions, identifies potentially suitable government opportunities and explains eligibility requirements, benefits, required documents and application procedures through clear, understandable spoken responses.

The application must prioritise speaking and listening as the primary way of interacting. Users should be able to complete the main assistance journey through voice without depending on typing or navigating complicated forms. Text input and on-screen information must remain available as supporting alternatives.

The platform must make government opportunities and financial support easier to discover, understand and access, especially for people who face language, literacy or digital-access barriers.

Follow this exact application flow:
1. Sign In / Create Account.
2. Language Selection.
3. Main Home Page.
4. Category Selection.
5. Category-Specific AI Conversation.
6. Relevant Government Scheme Results.
7. Scheme Details and Application Guidance.

Create an attractive, modern sign-in page with the application name and logo.

Include:
- Email address field.
- Password field.
- Sign In button.
- Create Account option.
- Forgot Password option.
- Appropriate input validation and error messages.

Create a matching registration page for new users.

The design should be welcoming and simple. Use a light pink and light purple visual theme.

For this initial stage, create the frontend authentication interface and validation. Keep it ready for real authentication integration. Do not pretend demo authentication is connected to a real user database.

After successful sign-in, navigate to the language selection page.

After signing in, display a separate language selection screen.

Provide exactly TWO language options:
- தமிழ் (Tamil)
- English
Do not add any other language settings.

Use attractive language selection cards with clear labels and a Continue button.

After the user selects a language, the entire application must change to that selected language.
The selected language must control the entire application interface, including:
- Home page headings.
- Category names and descriptions.
- Search placeholder and search results.
- Navigation menu labels.
- Profile and settings.
- Buttons and notifications.
- Conversation interface.
- Assistant messages.
- Government scheme information and application instructions.

When Tamil is selected, the entire interface must be displayed in natural, understandable Tamil.

When English is selected, the entire interface must be displayed in English.

Do not show English category names when Tamil is selected. Do not display both Tamil and English category labels together.

The selected language must remain consistent while navigating through the application. Allow users to change the selected language later through their profile or settings.

IMPORTANT: The application has only two interface language settings. However, the AI assistant must understand conversational Tamil, English, Tanglish (Tamil written using English letters) and naturally mixed Tamil-English. Tanglish is a supported conversation style, not a third interface language.

The home page is the central screen of Ungal Nanban AI.

Create a clean, attractive and organised layout.

At the top of the home page, create a navigation bar with three important elements:

LEFT SIDE – HAMBURGER MENU
Display a three-line hamburger menu icon.
When clicked, open a side navigation drawer containing:
- Chat History.
- Previous conversations.
- Option to reopen previous conversations.
- New Conversation option.
- Close menu option.
Display previous conversation titles and dates where available. Keep this navigation drawer functional.

CENTRE – SEARCH BAR
Display a prominent search bar.
Use a suitable placeholder:
English: "Search scholarships, government schemes, loans..."
Tamil: "உதவித்தொகைகள், அரசு திட்டங்கள், கடன்களைத் தேடுங்கள்..."
Users should be able to search for government schemes, scholarships, loans, financial assistance and other support programmes.
Display relevant matching results when available. Provide a helpful message when no results are found.

RIGHT SIDE – PROFILE ICON
Display a profile icon on the right side.
When clicked, open the profile and settings screen.
Include:
- User profile information.
- Selected language.
- Change language option.
- Account settings.
- Privacy settings.
- Sign Out option.

Display a friendly welcome message.
English:
"Welcome to Ungal Nanban AI!"
"How can I help you today?"

Tamil:
"உங்கள் நண்பன் AI-க்கு வரவேற்கிறோம்!"
"இன்று உங்களுக்கு நான் எப்படி உதவ முடியும்?"

Below this, display a short description explaining that users can discover government schemes, scholarships, financial assistance and support opportunities.

This is the MOST IMPORTANT section of the home page.
Display five large, visually attractive and clickable category cards.
Arrange them in a responsive grid. Use two columns on mobile where appropriate and a balanced grid on desktop. Make every card easy to identify and tap.

The five categories are:

CATEGORY 1 – STUDENTS SCHOLARSHIP
English title: Students Scholarship
Tamil title: மாணவர் கல்வி உதவித்தொகை
Description: Discover scholarships, education grants, tuition assistance and student financial support.
Tamil description: மாணவர்களுக்கான கல்வி உதவித்தொகைகள், கல்வி மானியங்கள் மற்றும் படிப்பிற்கான நிதி உதவிகளை அறியுங்கள்.

CATEGORY 2 – GOVERNMENT INVESTMENT SCHEMES
English title: Government Investment Schemes
Tamil title: அரசு சேமிப்பு மற்றும் முதலீட்டுத் திட்டங்கள்
Description: Explore government-backed savings and investment schemes, their benefits, eligibility, risks and conditions.
Tamil description: அரசு சார்ந்த சேமிப்பு மற்றும் முதலீட்டுத் திட்டங்கள், அவற்றின் நன்மைகள், தகுதிகள் மற்றும் நிபந்தனைகளை அறியுங்கள்.

CATEGORY 3 – BUSINESS LOAN / SUPPORT
English title: Business Loan / Support
Tamil title: வணிகக் கடன் / தொழில் ஆதரவு
Description: Discover government business loans, subsidies, financial assistance and entrepreneurship support.
Tamil description: தொழில் தொடங்குவதற்கும் மேம்படுத்துவதற்கும் கிடைக்கும் அரசு கடன்கள், மானியங்கள் மற்றும் நிதி உதவிகளை அறியுங்கள்.

CATEGORY 4 – SINGLE PARENT GOVERNMENT SCHEMES
English title: Single Parent Government Schemes
Tamil title: ஒற்றைப் பெற்றோருக்கான அரசு நலத்திட்டங்கள்
Description: Find government financial assistance, welfare benefits and support schemes for eligible single parents.
Tamil description: தகுதியுள்ள ஒற்றைப் பெற்றோருக்கான அரசு நிதி உதவிகள் மற்றும் நலத்திட்டங்களை அறியுங்கள்.

CATEGORY 5 – FARMERS SUPPORT / LOAN
English title: Farmers Support / Loan
Tamil title: விவசாயிகள் ஆதரவு / விவசாயக் கடன்
Description: Discover agricultural loans, subsidies, financial assistance and government farming support programmes.
Tamil description: விவசாயிகளுக்கான அரசு கடன்கள், மானியங்கள், நிதி உதவிகள் மற்றும் விவசாய ஆதரவுத் திட்டங்களை அறியுங்கள்.

The application must support two-way voice interaction. The AI assistant must not only listen to the user but also speak its responses aloud.

1. AI Voice Responses
- Every AI response must be converted into natural speech and played automatically by default.
- The assistant should speak fluent Tamil, English or tanglish according to the user's conversation language.
- Tamil responses must sound natural and conversational, not like robotic translations.
- Tanglish responses must sound natural and conversational, not like robotic translations.
- English responses must sound natural and conversational, not like robotic translations.
- Display the same response as a readable chat message while the audio plays.
- Provide controls to pause, resume, replay and stop the assistant's speech.
- Allow users to interrupt the assistant while it is speaking and immediately respond.
- Show a clear visual indicator when the assistant is speaking.

2. Bottom Input Bar – Voice and Text Options
At the bottom of every conversation screen, provide an easy-to-use input area with two interaction options:
- Voice Input (Microphone): The user speaks, and the application converts their speech into text. Display the recognised words in the conversation before sending them to the AI. The user should be able to edit the transcription before submitting it.
- Text Input (Keyboard): Users who prefer typing can enter their questions manually and send them.
Make the microphone the prominent primary option and the text input an accessible alternative.

3. Audio-to-Text and Text-to-Audio
- Convert the user's speech into text (Speech-to-Text).
- Convert the AI's written response into spoken audio (Text-to-Speech).
- Support Tamil, English and naturally mixed Tamil-English speech.
- Show listening, processing and speaking indicators.
- Handle microphone permission errors and speech recognition failures gracefully.

Important: Voice must be the primary way of interacting with Ungal Nanban AI. Text must remain available as an alternative. Both input methods must connect to the same AI conversation and provide the same assistance.

Each category card must have:
- A meaningful illustration or icon.
- Category title in the selected language.
- Short description in the selected language.
- Clear clickable interaction.
- Attractive rounded corners.
- Soft shadows and subtle hover effects.
Use alternating light pink and light purple card backgrounds while maintaining a consistent design.
Do not use English labels inside Tamil mode.

Every category card must be clickable.
When a user selects a category, navigate to a dedicated AI conversation screen.
The AI assistant must automatically understand which category the user selected.
Start the conversation with a category-specific welcome message.

Examples:
English: "Welcome! I'm here to help you with student scholarships. What kind of assistance are you looking for?"
Tamil: "வணக்கம்! மாணவர்களுக்கான கல்வி உதவித்தொகைகளைத் தேட உங்களுக்கு உதவுகிறேன். உங்களுக்கு என்ன வகையான உதவி தேவை?"
For other categories, create equally natural and relevant Tamil and English opening messages.

The assistant must ask relevant follow-up questions one at a time.
Examples of relevant questions include:
- Which district are you from?
- What is your age range?
- What course are you studying?
- What is your occupation?
- What type of business do you operate?
- What kind of assistance are you looking for?
Only ask questions relevant to the selected category. Explain why additional information is required when necessary.
Do not ask for unnecessary personal information.

Include:
- Conversation message bubbles.
- User messages.
- AI assistant messages.
- Large microphone button.
- Text input field.
- Send button.
- Listening indicator.
- Processing indicator.
- Speaking indicator.
- Stop and replay voice controls where supported.

Users must be able to communicate through both voice and text.
The assistant should understand Tamil, English, Tanglish and naturally mixed Tamil-English.
Respond in natural Tamil to Tamil conversations, English to English conversations and conversational Tanglish when users speak Tanglish.
Keep the selected category as conversation context. Allow users to return home and select another category.

After understanding the user's requirements, the AI assistant should help identify potentially relevant government schemes and financial support opportunities.
Create a results screen with attractive scheme cards.
Each scheme card should include:
- Scheme name.
- Purpose.
- Available benefits.
- Eligibility requirements.
- Required documents.
- Application deadline, if verified.
- Responsible department.
- Official government website link.
- Last-checked or verification date where available.
Clearly distinguish potentially suitable opportunities from confirmed eligibility. The assistant must never guarantee that a user qualifies or will receive approval.

When users open a scheme, display a detailed page containing:
1. What the scheme offers.
2. Who may be eligible.
3. Benefits and limitations.
4. Required documents.
5. Step-by-step application procedure.
6. Official application website.
7. Relevant department or contact information when verified.
Provide a clear option to save an opportunity.

IMPORTANT: Never invent government schemes, financial benefits, eligibility criteria, application deadlines or official links. Prefer official government sources. Clearly label demonstration records as sample data if real verification is not available.

Within the same Ungal Nanban AI assistant, help users understand government-backed savings and investment options.
Explain relevant options such as:
- Public Provident Fund (PPF).
- National Savings Certificate (NSC).
- Post Office savings schemes.
- Sukanya Samriddhi Account.
- Senior Citizens' Savings Scheme, where relevant.
- Fixed deposits and recurring deposits as general comparisons.
Explain eligibility, deposit requirements, time periods, liquidity, risks and applicable benefits using simple language.
Clearly distinguish government-backed schemes from private financial products.
Do not promise guaranteed profits beyond officially published terms. Do not fabricate interest rates or returns. Use verified and dated information when displaying current rates.
Do not give misleading personalised investment recommendations.

The home-page search bar must allow users to find government schemes, scholarships, loans, agricultural assistance and welfare support.
Search results must follow the selected interface language.
When users search in Tamil, understand Tamil queries. Also support English and common Tanglish search phrases.
Display relevant results with useful information and navigation to their details.

The hamburger menu must display previous conversations in an organised side drawer.
Users should be able to:
- Start a new conversation.
- View previous conversations.
- Reopen an earlier conversation.
- Identify conversations by category and date.

The profile screen should allow users to view basic profile information, change language preferences and access settings.
For this first frontend stage, local demo state is acceptable for demonstrating interactions. Prepare the application for persistent database storage later.

The entire application must use a beautiful, modern LIGHT PINK AND LIGHT PURPLE THEME.
Design direction:
- Soft pastel pink backgrounds.
- Light lavender and purple surfaces.
- White or very light backgrounds for content cards.
- Subtle pink-to-purple gradients for primary buttons.
- Rounded cards and buttons.
- Soft shadows.
- Elegant typography.
- Clean spacing.
- Friendly illustrations and icons.
- Consistent visual identity across every page.
The application should feel welcoming, trustworthy, professional and easy to use.
Avoid dark mode, overly bright colours, cluttered layouts and complicated navigation.
The design must be responsive and work properly on mobile phones, tablets and desktops.

- Implement navigation between all screens.
- Make sign-in and registration forms interactive with validation.
- Implement the language selection flow.
- Ensure Tamil and English interface translations are complete for all implemented screens.
- Make all five category cards clickable.
- Make the search bar interactive.
- Make the hamburger drawer open and close.
- Make the profile menu functional.
- Maintain the selected language during navigation.
- Maintain category context during conversations.
- Allow users to save and revisit demonstration opportunities.
- Provide clear loading, empty and error states.
- Do not show fake AI responses as if Gemini is already connected.
- Do not claim authentication, database storage or voice services are connected unless they actually work.
Keep the project code organised, reusable and ready for integration with Gemini AI, secure authentication, a verified government scheme knowledge base, voice services and persistent storage.

For this first development stage, create the complete frontend foundation of Ungal Nanban AI.
The required screens are:
1. Sign In.
2. Create Account.
3. Language Selection.
4. Home Page.
5. Hamburger / Chat History Drawer.
6. Profile and Settings.
7. Category-Specific AI Conversation.
8. Government Scheme Results.
9. Scheme Details.
10. Financial Guidance.

The final result must look like a real, professional government assistance and financial support platform, not a generic chatbot template.
Prioritise the exact application flow, the five category cards, dynamic Tamil-English language switching and the pink-purple light theme.

Follow these development priorities carefully:

Priority 1 – Complete Frontend
Build all required screens, responsive layouts, navigation, Tamil-English, Tanglish translations, category cards, conversation screens, scheme results and financial guidance.

Priority 2 – Working Voice Interaction
Implement real Speech-to-Text and Text-to-Speech using browser-supported capabilities where available. The microphone must actually request permission, capture speech and display the transcription. The assistant must actually speak its responses. Provide graceful fallbacks when browser or device support is unavailable.

Priority 3 – AI Integration Readiness
Prepare a clean integration layer for Gemini API. Never expose API keys in frontend code. Do not display simulated AI responses as real AI-generated responses.

Priority 4 – Scheme Data
Use a small, clearly labelled demonstration dataset until verified government data sources are connected.

Priority 5 – Testing
Test the complete user journey on mobile and desktop. Test Tamil and English switching, category selection, voice input, spoken responses, text input, navigation and error handling.

Build in small, functional stages. Do not create non-functional buttons or screens that only look complete.
If a feature requires an API key, external service, backend or additional configuration, clearly identify the requirement rather than pretending it is already connected.

The most important demonstration journey is:
Sign In → Select Language → Home Page → Select a Category → Speak in selected Language → AI Understands the Request → AI Speaks Its Response → Display Relevant Scheme Results → Explain Application Steps.

This complete journey must be the primary development target.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3a2f3bc5-2a7f-4d8a-87a1-e10ebfd896ed).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
