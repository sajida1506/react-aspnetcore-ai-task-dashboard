# 🎮 Focus Flow

Focus Flow is a full-stack productivity dashboard that converts unstructured thoughts into structured, actionable tasks using AI.

Users can:
- Dump random thoughts
- Generate AI-powered task suggestions
- Save important tasks
- Track activity stats

---

## 🖼️ Application Preview

![Focus Flow Screenshot](./website_images/focus_flow.png)

---

## 🎬 Demo Video

<video width="800" controls>
  <source src="./website_images/VideoProject.mp4" type="video/mp4">
  Your browser does not support HTML5 video.
</video>

---

## 🤖 AI Integration

Task suggestions are generated using:

- **Ollama AI (Local LLM Integration)**  
- ASP.NET Core backend communicates with Ollama
- AI converts brain dump text into structured task objects

This makes the system:
- Dynamic
- Extensible
- AI-enhanced
- Ready for production-level improvements

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Component-based architecture
- REST API integration

### Backend
- ASP.NET Core Web API
- Clean Controller → Service architecture
- Swagger API documentation
- Ollama AI integration

---

## 📂 Project Structure

```
FocusFlow/
│
├── FocusFlowBackend/
│   └── FocusFlowWebApi/
│       ├── Controllers/
│       ├── Models/
│       ├── Services/
│
├── FocusFlowFrontend/
│   ├── src/
│   ├── components/
│   ├── styles/
│
└── website_images/
    └── focus_flow.png
```

---

## 🚀 How To Run

### 1️⃣ Run Ollama (Required for AI)

Make sure Ollama is installed and running:

1. Setup Ollama
Download & Install: Get it at ollama.com.

Pull the Model: Open your terminal and run:
ollama pull llama3.2

### 2️⃣ Run Backend

```bash
cd FocusFlowBackend/FocusFlowWebApi
dotnet run
```

```packages installed - bash

dotnet add package OllamaSharp
dotnet add package Swashbuckle.AspNetCore

Swagger available at:

```
https://localhost:xxxx/swagger
```

---

### 3️⃣ Run Frontend

```bash
cd FocusFlowFrontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:xxxx
```

---

## 🧠 Architecture Flow

React Frontend  
⬇  
ASP.NET Core Web API  
⬇  
Service Layer  
⬇  
Ollama AI (Local LLM)  
⬇  
Structured Task Output  

---

## 🔮 Future Enhancements

- Database persistence (SQL Server / PostgreSQL)
- Task prioritization (High/Medium/Low)
- User authentication (JWT)
- Cloud deployment
- AI response caching

---

## 👩‍💻 Author

Sajida Begum |
Software Developer | Full Stack | AI-integrated applications