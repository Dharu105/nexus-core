from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import ollama
import shutil
import os
from datetime import datetime
import PyPDF2

app = FastAPI()

# =========================
# CORS
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# ROOT
# =========================
@app.get("/")
def home():
    return {"status": "AI Backend Running 🚀"}


# =========================
# CHAT API
# =========================
@app.post("/chat")
async def chat(message: str = Form(""), file: UploadFile = File(None)):

    try:

        lower_msg = message.lower()

        # =========================
        # DATE
        # =========================
        if "date" in lower_msg:
            return {"response": f"📅 {datetime.now().strftime('%d %B %Y')}"}

        # =========================
        # TIME
        # =========================
        if "time" in lower_msg:
            return {"response": f"🕒 {datetime.now().strftime('%I:%M %p')}"}

        extracted_text = ""
        image_path = None

        # =========================
        # FILE HANDLING
        # =========================
        if file:

            os.makedirs("uploads", exist_ok=True)

            file_path = f"uploads/{file.filename}"

            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)

            # =========================
            # PDF
            # =========================
            if file.filename.endswith(".pdf"):

                pdf_reader = PyPDF2.PdfReader(file_path)

                max_pages = min(2, len(pdf_reader.pages))

                for i in range(max_pages):

                    page = pdf_reader.pages[i]

                    text = page.extract_text()

                    if text:
                        extracted_text += text

                extracted_text = extracted_text[:1500]

                final_prompt = f"""
                User Question:
                {message}

                PDF Content:
                {extracted_text}

                Give short accurate answer.
                """

                response = ollama.chat(
                    model="gemma3:4b",
                    messages=[{"role": "user", "content": final_prompt}],
                )

                return {"response": response["message"]["content"]}

            # =========================
            # IMAGE
            # =========================
            elif file.content_type.startswith("image/"):

                image_path = file_path

                response = ollama.chat(
                    model="llava",
                    messages=[
                        {
                            "role": "user",
                            "content": message if message else "Describe this image",
                            "images": [image_path],
                        }
                    ],
                )

                return {"response": response["message"]["content"]}

        # =========================
        # NORMAL CHAT
        # =========================
        response = ollama.chat(
            model="gemma3:4b", messages=[{"role": "user", "content": message}]
        )

        return {"response": response["message"]["content"]}

    except Exception as e:

        return {"response": f"❌ Error: {str(e)}"}
