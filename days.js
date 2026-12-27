// One line per study day:  Topic | video(s) | interview questions | hands-on tasks   (";" separates items)
// Item ids come from position, so add new items at the END of a list to keep saved ticks in place.
const PHASES = [
{name:"Python", when:"Month 1", color:"#7384ff", outcome:"I can write small Python programs confidently without copying.",
 mid:["Command-line expense tracker", "Add, list and total expenses from the terminal, saved in a CSV. Uses files, dictionaries, functions and error handling.", "Finish the tracker: add, list, total by category, no crash on bad input", "Run it as a new user would and fix 2 things (you will put it on GitHub in week 4)"],
 project:"Expense Tracker", what:"Streamlit app: add expenses, list them, totals by category, colourful charts, monthly summary.",
 test:"From scratch: take user input, store it in a list of dictionaries, save to a file and print a summary, without looking at old code.",
 weeks:[["First steps",String.raw`
Install Python, print, variables, input|Python and VS Code setup, print, variables and input for beginners|What is a variable?;What does input() always return, and why does that matter?|Install Python and VS Code, then run a file that prints your name;Ask for name and age, reply with an f-string
Numbers, strings, if/else|Python if else and comparison operators for beginners|What is the difference between = and ==?;What is the difference between int, float and str?|Write a program that says whether a number is even or odd;Turn a mark out of 100 into a grade
Loops|Python for loop and while loop for beginners|When would you use while instead of for?;What do break and continue do?|Print the multiplication table of any number;Add up numbers until the user types 0
Lists and dictionaries|Python lists and dictionaries for beginners|When do you pick a dictionary over a list?;How do you read a key that may not exist?|Build a shopping list you can add to and remove from;Store 3 contacts in a dictionary and loop through them
Functions|Python functions, parameters and return for beginners|What is the difference between print and return?;What is a default parameter?|Write add, subtract, multiply and divide as functions;Turn your grade program into a function
Mini-project: number guessing game|Python random module for beginners|Walk me through your guessing game step by step|Build the game with too high / too low hints;Count the attempts and offer to play again`,
"Mini test: ask for 5 numbers, store them in a list, print the biggest, smallest and average using your own functions"],
["Python getting real",String.raw`
Strings, list methods, slicing|Python string methods and slicing|Why are strings called immutable?;What does s[::-1] do?|Check whether a word is a palindrome;Count the vowels in a sentence
Tuples, sets, comprehensions|Python tuples, sets and list comprehension|List vs tuple vs set: when do you use each?;Rewrite a simple for loop as a list comprehension|Remove duplicates from a list with a set;Store 3 students with marks in a nested dictionary
Files and CSV|Python read and write files and CSV|Why use "with open(...)" instead of plain open()?;What is the difference between modes r, w and a?|Save 3 lines to a text file and read them back;Write and read a small CSV of expenses
Errors and debugging|Python try except and reading error messages|What happens when an exception is not caught?;What is finally for?|Make your calculator survive letters and divide by zero;Break a program on purpose and explain the error message
Modules, pip, virtual environments|Python virtual environment and pip explained|Why does each project need its own virtual environment?;What is requirements.txt?|Create a venv and install requests;Move your functions into a second file and import them
Mini-project: expense tracker in a file|Python command line expense tracker project|How does your program keep data after it closes?|Add, list and total expenses saved in a CSV;Handle a wrong amount without crashing`,
"Mini test: read a CSV of expenses and print the total for each category"],
["OOP and structure",String.raw`
Classes and objects|Python classes and objects for beginners|What is the difference between a class and an object?;What is self?|Create a Book class with title and author;Make 3 books and print them
Methods and attributes|Python class methods, attributes and __init__|What does __init__ do?;What is the difference between a method and a function?|Create a BankAccount class with deposit and withdraw;Refuse a withdrawal bigger than the balance
Inheritance, the idea only|Python inheritance explained simply|What is inheritance, with a real-life example?;What does super() do?|Make SavingsAccount inherit from BankAccount and add interest
Organising code into files|Python project structure and importing your own modules|What does if __name__ == "__main__" do?;Why split code into small functions?|Split one of your programs into main.py, storage.py and models.py
To-do app: the classes|Python to-do list app using classes|Which classes did you choose, and why?|Write Task and TaskList classes;Add, complete and delete tasks
To-do app: save and polish|Python save objects to a JSON file|What are the four pillars of OOP, in simple words?|Save and load tasks from a JSON file;Add a simple text menu`,
"Mini test: write a Student class that stores marks and returns the average, without help"],
["Git and your first project",String.raw`
Git basics|Git for beginners: init, add, commit, status|What is the difference between Git and GitHub?;What is a commit?|Put your to-do app in Git and make 3 small commits
GitHub and README|How to push a project to GitHub and write a README|What does git push do?;What belongs in .gitignore?|Push the to-do app to GitHub;Write a README with how to run it
JSON basics and Streamlit hello|Streamlit tutorial for beginners|What is JSON, and how do you load it in Python?|Convert a dictionary to JSON and back;Run a Streamlit page with a title and a button
Expense Tracker: add and list|Streamlit forms and tables|How does Streamlit rerun your script?|Build the form: amount, category, date, note;Show saved expenses in a table
Expense Tracker: charts and summary|Streamlit charts with pandas|How did you calculate the totals by category?|Add totals by category and a colourful chart;Add a monthly summary
Expense Tracker: publish|How to write a great GitHub README|Explain your Expense Tracker in 2 minutes|Push it with a screenshot, features, tech stack and how to run;Pin the repo and add a portfolio card`,
"Month 1 test: take input, store a list of dictionaries, save to a file and print a summary, without old code"]]},

{name:"Backend", when:"Month 2", color:"#4c9fe8", outcome:"I can build a small backend API with a database and a simple interface.",
 mid:["Weather logger", "Fetch weather from a public API, store it in SQLite and print a report with SQL. Uses requests, JSON and SQL.", "Build it: fetch, save to SQLite, report the average and hottest day", "Push it to GitHub with a short README"],
 project:"Notes / Tasks App", what:"FastAPI backend, SQL database and a simple web UI: create, read, update, delete, search and filter.",
 test:"Explain what an API is in simple words, and build a new endpoint such as “mark task complete” without help.",
 weeks:[["Web and APIs",String.raw`
How the web works|How the web works: client, server and HTTP|What happens when you type a URL and press Enter?;What is a server?|Open browser dev tools and find 3 requests a page makes
HTTP methods and status codes|HTTP methods and status codes explained|GET vs POST: what is the difference?;What do 200, 404 and 500 mean?|Make a small table of 8 status codes with your own examples
What an API is|What is an API, REST API explained simply|Explain an API to a non-technical friend;What makes an API REST?|Call a free public API in the browser and read the JSON
Calling APIs with requests|Python requests library tutorial|How do you check that a request worked?;What is a timeout, and why set one?|Fetch weather or jokes from a public API with requests;Print only the 2 fields you need
JSON in depth|Working with nested JSON in Python|How do you safely read a deeply nested key?|Pull a list out of nested JSON and save it as CSV
Secrets and .env|Python dotenv and environment variables|Why must API keys never be committed?;What do you do if a key leaks?|Move a fake API key into .env and add it to .gitignore`,
"Mini test: write a script that calls a public API, handles a failure and prints a clean summary"],
["SQL",String.raw`
Tables, SELECT, WHERE|SQL for beginners: SELECT and WHERE|What is a primary key?;What does WHERE do?|Create a SQLite table of 10 expenses and query it 5 ways
INSERT, UPDATE, DELETE|SQL INSERT, UPDATE and DELETE explained|What happens if you forget WHERE in a DELETE?|Add, change and remove rows in your table
Sorting and grouping|SQL ORDER BY, GROUP BY and aggregate functions|WHERE vs HAVING: what is the difference?|Find the total and average expense per category
JOIN basics|SQL INNER JOIN and LEFT JOIN explained visually|INNER JOIN vs LEFT JOIN?;What is a foreign key?|Create users and tasks tables, then join them
SQLite from Python|Python sqlite3 tutorial|What is SQL injection, and how do ? placeholders stop it?|Move your expense tracker data from CSV to SQLite
PostgreSQL ideas|PostgreSQL vs SQLite explained|When would you move from SQLite to PostgreSQL?;What is an index?|Add an index to a table and write down when it helps`,
"Mini test: with two tables, list each user and how many tasks they have"],
["FastAPI",String.raw`
First FastAPI app|FastAPI tutorial for beginners|What is FastAPI, and why use it?;What is the /docs page?|Run a hello world API and open the automatic docs
Path and query parameters|FastAPI path and query parameters|Path parameter vs query parameter?|Build /tasks/{id} and /tasks?done=true with fake data
Request bodies and Pydantic|FastAPI Pydantic models and request body|What does Pydantic do for you?;What does a 422 error mean?|Add POST /tasks with a checked title and due date
Update, delete and errors|FastAPI CRUD and HTTPException|PUT vs PATCH?;Which status code means created?|Add update and delete;Return a clear 404 for a missing task
Connecting a database|FastAPI with a SQLite database|Why should data not live in a Python list?|Save tasks in SQLite instead of memory
Testing basics|FastAPI testing with pytest and TestClient|What is an edge case?;Why write tests at all?|Write 3 tests, one of them for a missing task`,
"Mini test: add an endpoint that marks a task complete, without help"],
["Notes / Tasks App",String.raw`
Just enough HTML and CSS|HTML and CSS crash course for beginners|What do HTML, CSS and JavaScript each do?|Build one plain page with a form and a list
Just enough JavaScript|JavaScript fetch API for beginners|What does fetch do?;What is async, in simple words?|Load your tasks from the API and show them on the page
Project: create and list|FastAPI with an HTML and JavaScript frontend|What is CORS?|Add tasks from the page and see them appear
Project: edit, delete, search|How to add search and filter to a REST API|Where should filtering happen: browser or server?|Add edit, delete and a search box
Project: clean up and test|How to clean up a small Python project|Draw and explain your app's architecture|Fix the 3 roughest things;Add tests for search
Project: publish|How to document an API in a README|Explain this project in 2 minutes|Publish with a screenshot and API examples;Add a portfolio card`,
"Month 2 test: explain an API in simple words, then add a new endpoint without help"]]},

{name:"LLM basics", when:"Month 3", color:"#4fc1c6", outcome:"I can build an app that talks to an LLM and uses tools, with the API directly and no framework yet.",
 mid:["Smart email sorter", "Sort messages by type and urgency and return checked JSON. Uses API calls, prompting and structured output.", "Finish the sorter: read emails from a file, save the results as CSV", "Push it to GitHub with sample input and output"],
 project:"Chatbot That Uses Tools", what:"Chat interface with calculator, weather, search and date/time tools. Shows which tool it used and why.",
 test:"Add a brand-new tool to the chatbot by myself, and explain how tool calling works step by step.",
 weeks:[["How LLMs work, first calls",String.raw`
How an LLM works|How large language models work, explained simply|What is an LLM, in 2 minutes?;Why do LLMs hallucinate?|Ask a chatbot 5 factual questions and check each answer
Tokens and context window|LLM tokens and context window explained|What is a token?;What happens when the context window is full?|Count the tokens in 3 texts with a tokenizer tool
First API call|LLM API Python quickstart for beginners|What are the system, user and assistant roles?|Get an API key into .env and print one reply
Temperature and settings|LLM temperature and max tokens explained|When do you want a low temperature?|Ask the same question 5 times and compare the answers
Conversation history|Build a chatbot with memory in Python|Does the API remember your last message?|Make a terminal chat that keeps the history
Streaming|Streaming LLM responses in Python|Why stream a response?|Stream the reply word by word in your terminal chat`,
"Mini test: build a small terminal chatbot with a system prompt, without old code"],
["Prompting and structured output",String.raw`
Clear prompts|Prompt engineering basics|What makes a prompt good?|Improve one vague prompt in 3 rounds and save each version
Few-shot examples|Few-shot prompting explained|Zero-shot vs few-shot?|Classify 10 customer messages using 3 examples
Step-by-step prompts|Chain of thought prompting explained|When does asking for steps help, and what does it cost?|Test a maths word problem with and without steps
JSON output|LLM structured output JSON tutorial|Why ask a model for JSON?|Turn a messy receipt text into JSON
Checking the output|Validate LLM output with Pydantic|What do you do when the JSON is invalid?|Check the receipt with Pydantic and retry once on failure
Mini-project: email sorter|Build an LLM text classifier in Python|How would you measure whether it is accurate?|Sort 10 sample emails by type and urgency, as JSON`,
"Mini test: extract name, date and amount from any text as checked JSON"],
["Tool calling and embeddings",String.raw`
Tool calling idea|LLM function calling explained|Who actually runs the tool: the model or your code?|Draw the tool calling loop on paper
First tool: calculator|Function calling Python tutorial|What goes in a tool definition?|Give the model a calculator tool and return the result
Several tools|LLM multiple tools in Python|How does the model choose a tool?|Add weather and current date/time tools
Tool errors|Error handling for LLM tool calls|What should the model see when a tool fails?|Make the weather tool fail and recover politely
Embeddings|Embeddings explained simply|What is an embedding?;What is cosine similarity?|Embed 10 sentences and find the closest to a question
Cost and safety|LLM cost, caching and prompt injection basics|How would you cut LLM costs?;What is prompt injection?|Log tokens and cost for each call;Try one prompt injection on your own bot`,
"Mini test: explain tool calling step by step, then add a new tool"],
["Chatbot That Uses Tools",String.raw`
Chat interface|Streamlit chat app tutorial|How do you keep chat history in Streamlit?|Build the chat screen with your terminal bot behind it
Connect the tools|Streamlit chatbot with function calling|Walk through one message from user to final answer|Connect calculator, weather and date/time
Search tool|Add web search or file search to an LLM app|Why should you not trust search results blindly?|Add a file or web search tool
Show the tool used|Designing chat UI that shows AI tool use|Why show users which tool was used?|Show the tool name and the reason in the chat
Errors and polish|Handling API errors and timeouts in Python|What are retries and timeouts?|Handle a tool failure, a rate limit and an empty message
Publish|How to record a demo GIF for GitHub|Explain this project in 2 minutes|Publish with a demo GIF;Add a portfolio card`,
"Month 3 test: add a brand-new tool by yourself and explain every step"]]},

{name:"RAG", when:"Month 4", color:"#a5d86e", outcome:"I can build a system that answers questions from documents with sources.",
 mid:["PDF search tool", "Ask a question and get the 3 best passages with page numbers. Uses chunking, embeddings and a vector database.", "Build it: load a PDF, store the chunks, print the top 3 with pages", "Push it to GitHub with 3 example searches"],
 project:"Chat With Your PDF", what:"Upload a PDF, ask questions and get answers with cited pages, in an eye-catching interface.",
 test:"Explain the full RAG pipeline (load, chunk, embed, store, retrieve, answer) in my own words.",
 weeks:[["Load and chunk",String.raw`
Why RAG|What is RAG, retrieval augmented generation explained|What problem does RAG solve?;RAG vs fine-tuning?|Draw the 6 RAG steps on paper
Loading text and PDFs|Extract text from PDF with Python|What makes PDFs hard to read?|Extract text from a PDF and keep the page numbers
Loading web pages|Web scraping with BeautifulSoup for beginners|What should you check before scraping a site?|Get clean text from one article page
Chunking basics|RAG chunking strategies explained|What is a chunk, and why not use the whole document?|Split text into 500-character chunks
Overlap and smart splitting|Recursive text splitting and chunk overlap|What does overlap solve?;Small chunks vs large chunks?|Compare 2 chunk sizes on the same page
Metadata|Metadata in RAG explained|Why store a page number with every chunk?|Save chunks with file name and page number`,
"Mini test: turn any PDF into chunks with page numbers"],
["Embed, store, retrieve",String.raw`
Embedding chunks|Text embeddings for RAG in Python|Must the question and documents use the same embedding model?|Embed all chunks from one PDF
Vector databases|Vector database explained, Chroma tutorial|What does a vector database do?|Install Chroma and store your chunks
Top-k search|Similarity search top k explained|What is top-k, and how do you choose k?|Ask 5 questions and read the top 3 chunks
Is it relevant?|How to improve RAG retrieval|What do you do when nothing relevant is found?|Set a score limit and test a question the PDF can't answer
Metadata filters and hybrid search|Hybrid search and metadata filtering in RAG|Keyword search vs semantic search?|Filter results by file or page range
Re-ranking idea|Re-ranking in RAG explained|What does a re-ranker add?|Re-order 10 chunks with an LLM and compare`,
"Mini test: build a search that returns the 3 best chunks with their pages"],
["Answers you can trust",String.raw`
Answer from context|RAG prompt template tutorial|What should a RAG prompt tell the model?|Answer a question using only the retrieved chunks
Citations|RAG with citations in Python|How do you know a citation is real?|Add page citations to each answer
Saying I don't know|Reducing hallucination in RAG|Why is “I don't know” a good answer?|Make it refuse 3 questions that are not in the PDF
Follow-up questions|Conversational RAG and query rewriting|Why does “what about the second one?” break search?|Rewrite follow-ups into full questions
Evaluating RAG|How to evaluate a RAG system|Retrieval quality vs answer quality?|Write 10 test questions with expected answers
Common failures|Common RAG problems and fixes|Name 3 RAG failures and a fix for each|Find one wrong answer and trace which step caused it`,
"Mini test: explain load, chunk, embed, store, retrieve, answer without notes"],
["Chat With Your PDF",String.raw`
Upload screen|Streamlit file uploader tutorial|What happens in your app after a file is uploaded?|Build the upload screen with progress
Chat and answers|Build a chat with PDF app in Python|How do you avoid embedding the same file twice?|Connect upload, search and answer
Show sources|Showing sources in a RAG app|Why do users need to see sources?|Show page and quoted snippet under each answer
Improve quality|Tuning chunk size and top k in RAG|What did you change, and how did you measure it?|Run your 10 questions, change one thing, run again
Design and edge cases|Streamlit theming and layout|What if the PDF is a scan with no text?|Handle empty, huge and scanned PDFs;Polish the look
Publish|How to present a RAG project on your portfolio|Explain this project in 2 minutes|Publish with a demo;Add a portfolio card`,
"Month 4 test: explain the full RAG pipeline in your own words"]]},

{name:"AI agents", when:"Month 5", color:"#f7e463", outcome:"I can build a multi-step agent that plans, uses tools and completes a workflow.",
 mid:["Study helper agent", "A LangGraph agent that picks between 2 tools and asks before saving a file. Uses the agent loop, routing, memory and approval.", "Build it: explain a topic, make a quiz, ask approval, save the notes", "Push it to GitHub with a drawing of the graph"],
 project:"Research Agent", what:"Give it a topic: it searches, reads sources, plans sections and writes a report with links, showing live steps.",
 test:"Draw my agent's flow (state, nodes, tools, stopping condition) and explain where it can fail.",
 weeks:[["What an agent is",String.raw`
Agent vs chatbot|What is an AI agent, explained simply|What makes an agent different from a chatbot?|List 3 real tasks that need an agent and 3 that don't
The agent loop|Build an AI agent from scratch in Python|What is a stopping condition, and why do you need one?|Write a loop: think, call tool, read result, repeat
ReAct|ReAct agent pattern explained|What does ReAct stand for, and how does it work?|Print each reason and action your agent takes
Plan and execute|Plan and execute agents explained|ReAct vs plan-and-execute?|Make an agent write a plan before it acts
Reflection|Reflection pattern for AI agents|What does a self-check cost, and when is it worth it?|Have the agent review and improve its own answer
Human approval|Human in the loop for AI agents|Which actions should always need approval?|Ask for yes/no before the agent writes a file`,
"Mini test: build a small agent loop with 2 tools and a step limit"],
["LangGraph",String.raw`
State, nodes, edges|LangGraph tutorial for beginners|What are state, nodes and edges?|Build a graph with 2 nodes
Conditional routing|LangGraph conditional edges|When do you need a conditional edge?|Send maths questions and chat questions to different nodes
Tools in LangGraph|LangGraph agent with tools|How does a tool result get back into the state?|Rebuild your tool agent in LangGraph
Checkpoints|LangGraph checkpoints and persistence|What is a checkpoint for?|Stop a run and continue it later
Approval in LangGraph|LangGraph human in the loop interrupt|How do you pause a graph for a person?|Pause before a risky tool and resume after approval
Memory|Short-term and long-term memory in AI agents|Short-term vs long-term memory?|Remember the user's name between two sessions`,
"Mini test: draw your graph and explain each node"],
["MCP, multi-agent, guardrails",String.raw`
What MCP is|Model Context Protocol explained|What problem does MCP solve?;MCP server vs client?|List 3 existing MCP servers and what each one does
Using an MCP server|How to use an MCP server|What can an MCP server expose?|Connect one existing server and call a tool
Build a tiny MCP server|Build an MCP server in Python|When would you build your own server?|Build a server with one tool, such as search my notes
Multi-agent idea|Multi-agent supervisor pattern explained|When is one agent better than many?|Build a supervisor with a researcher and a writer
Guardrails|AI agent guardrails explained|Name 3 guardrails you would add to any agent|Block bad input and check output before showing it
Tool permissions|AI agent security and tool permissions|What does least privilege mean for an agent?|Give your agent read-only access and test it`,
"Mini test: explain MCP and guardrails in 2 minutes each"],
["Research Agent",String.raw`
Plan the graph|How to design an AI agent workflow|What is your agent's stopping condition?|Draw the flow: search, read, plan, write
Search and read|Web research agent in Python|How do you decide which sources to keep?|Build the search and read nodes
Plan and write|AI report writing agent with LangGraph|How do you stop invented sources?|Build the plan and write nodes, with links
Live steps|Streaming LangGraph progress to a UI|Why show steps while the agent works?|Show searching, reading, writing in the interface
Test and fix|Debugging AI agents|Where does your agent fail most often?|Run 5 topics and fix the most common failure
Publish|How to demo an AI agent project|Explain this project in 2 minutes|Publish with a demo;Add a portfolio card`,
"Month 5 test: draw state, nodes, tools and stopping condition, and explain where it can fail"]]},

{name:"Production", when:"Month 6", color:"#f59b42", outcome:"My agent is reliable, observable, deployed and ready to demo to recruiters.",
 mid:["Agent report card", "A scored report on one of your agents: accuracy, failures, cost and time per run. Uses evals, logging and tracing.", "Build it: run your 20 cases and create one report page", "Push it to GitHub with one failure you found and fixed"],
 project:"Production Agent", what:"My best agent with evals, logging, guardrails and Docker, deployed live with a link in the README.",
 test:"Show my eval results and explain one failure I found and fixed.",
 weeks:[["Evals",String.raw`
Why evals|LLM evals explained for beginners|Why are normal unit tests not enough for LLM apps?|Pick your best agent and write what good looks like
Building a test set|How to build an eval dataset|What makes a good test case?|Write 20 cases, including 5 hard ones
Scoring with code|Rule-based evaluation for LLM apps|What can you check without an LLM?|Score all 20 cases with a script
LLM as judge|LLM as a judge explained|What can go wrong with an LLM judge?|Add a judge and compare it with your own scores
Regression testing|Regression testing prompts|How do you know a prompt change made things better?|Change a prompt and compare before and after
Evaluating agent steps|How to evaluate AI agents and tool use|Right answer, wrong steps: is that a pass?|Check that the right tool was called in 5 cases`,
"Mini test: show your score table and explain the worst case"],
["Logging and reliability",String.raw`
Logging|Python logging tutorial|Why logging instead of print?|Log every step and tool call
Tracing|LLM observability and tracing explained|What is a trace?|See one full agent run in a tracing tool
Cost per run|Tracking LLM token cost|How would you explain your cost per run?|Record cost and time for 10 runs
Retries and timeouts|Retries with exponential backoff in Python|What is exponential backoff?|Add retries and a timeout to every outside call
Fallbacks|Fallbacks and graceful failure in LLM apps|What should users see when things break?|Add a fallback model and a clear error message
Caching|Caching LLM responses|When is caching unsafe?|Cache repeated questions and measure the saving`,
"Mini test: break your agent on purpose and find the cause using only the logs"],
["Security and Docker",String.raw`
Key handling|API key security best practices|Where do keys live in production?|Check your repo history for secrets
Prompt injection defence|Prompt injection attacks and defences|Direct vs indirect prompt injection?|Attack your own agent 5 ways and fix one
Data privacy|Data privacy basics for AI apps|What should never go into logs?|Hide emails and phone numbers in your logs
Docker basics|Docker tutorial for beginners|Image vs container?;Why use Docker?|Run a hello world container
Docker for your app|Dockerize a FastAPI or Streamlit app|What does each line of your Dockerfile do?|Build and run your agent in Docker
Compose and config|Docker Compose explained|How do you pass secrets to a container?|Run app and database together`,
"Mini test: a friend can run your app with one Docker command"],
["Go live",String.raw`
Choose a host|Deploy a Python AI app for free|How did you choose your hosting?|Compare 2 low-cost hosts and pick one
Deploy the backend|Deploy a Dockerized FastAPI app|What is a health check?|Put the backend live
Deploy the interface|Deploy a Streamlit app|What changes between local and production?|Put the interface live and test it on your phone
Limits and protection|Rate limiting a public AI app|How do you stop strangers spending your API money?|Add a rate limit and a spending cap
Diagram and demo|How to draw a software architecture diagram|Explain your architecture in 2 minutes|Make an architecture diagram and a short demo video
Final polish|How to write a case study for a tech project|What are your project's limitations?|Add results and limitations to the README;Put the live link on your portfolio`,
"Month 6 test: show eval results and explain one failure you found and fixed"]]},

{name:"Flagship and jobs", when:"Months 7–9", color:"#ff6a4d", weekly:true, outcome:"I have a flagship agent and I am applying and interviewing with confidence.",
 steps:["Week 26: plan, design and repo ready","Week 28: main workflow, tools and approval working","Week 30: evals, logging and a polished interface","Week 32: live demo and case study published","Week 34: resume done and first 10 applications sent","Week 36: mock interviews done and feedback used"],
 project:"Flagship agent", what:"One real problem solved end to end: several tools, human approval, evals, logging, live demo and a case study.",
 test:"Explain problem, approach, results and what I learned, in 5 minutes with a live demo.",
 weeks:[["Months 7–9, week by week",String.raw`
Pick the problem|How to choose a portfolio project that gets interviews|Tell me about yourself: SDE background to AI agents;DSA: arrays, 5 easy problems|Pick one real problem and talk to 2 people who have it;Write a one-page plan with tools and approval points
Design the agent|AI agent system design|Design a REST API for your project;DSA: strings, 5 easy problems|Draw the architecture;Set up the repo and first graph
Core workflow|Building reliable AI agents|Explain LLMs and tokens in 2 minutes;DSA: hash maps, 5 problems|Get the main path working from start to finish
Tools and approval|Human approval design for AI agents|Explain tool calling and MCP in 2 minutes each;DSA: two pointers, 5 problems|Connect every tool;Add approval before important actions
Evals and logging|Evaluating AI agents in production|Explain evals and guardrails in 2 minutes each;DSA: stacks and queues, 5 problems|Write 25 test cases;Add tracing and cost per run
Better interface|React for beginners|Explain RAG and embeddings in 2 minutes each;DSA: recursion, 4 problems|Polish the interface, in React or Next.js if time permits
Deploy|Deploying AI agents to production|How would you scale your agent to 10,000 users?;DSA: sorting and searching, 5 problems|Deploy the live demo;Test it with 3 real users
Case study|How to write a portfolio case study|What was the hardest bug, and how did you fix it?;DSA: 5 mixed problems|Write problem, approach, results, what I learned;Update the portfolio
Resume and profiles|AI engineer resume tips|Walk me through your resume;Why AI agents?|Rewrite your resume around projects;Polish LinkedIn and GitHub
Start applying|How to find AI engineer jobs|System design: caching and queues;DSA: 5 medium problems|Apply to 10 roles, searching by skill: LangGraph, RAG, MCP, evals;Track them in a sheet
Mock interviews|AI engineer mock interview|Do 2 full mock interviews;Explain any line of your own project code|Fix the 3 weakest answers;Apply to 10 more roles
Review and keep going|How to learn from job rejections|Which question do you still avoid?;DSA: 5 mixed problems|Review feedback and pick the next thing to learn;Apply to 10 more roles`]]}
];
const FINISH = ["Write Python programs and a FastAPI backend with a database, from scratch","Call LLM APIs, write good prompts, get structured JSON output","Build tool-using chatbots and explain tool calling clearly","Build a RAG system with citations and evaluate it","Build a multi-step agent with LangGraph and MCP tools","Add evals, guardrails, logging, and deploy an agent live","Show 6+ monthly projects on an active GitHub and a modern portfolio","Explain AI agent concepts simply in interviews and apply with confidence"];
