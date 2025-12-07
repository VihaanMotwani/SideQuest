from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
import httpx

load_dotenv()

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Allow Next.js frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

YELP_API_KEY = os.getenv("YELP_API_KEY")

@app.get("/")
def read_root():
    return {"message": "SideQuest Backend is running"}

@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "SideQuest Backend is healthy"}

@app.post("/api/chat")
async def chat_with_yelp(payload: dict):
    if not YELP_API_KEY:
        raise HTTPException(status_code=500, detail="Yelp API Key not configured")
    
    # This is where we will proxy to Yelp's AI API
    # For now, just a placeholder
    return {"message": "Yelp API integration coming soon", "payload_received": payload}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
