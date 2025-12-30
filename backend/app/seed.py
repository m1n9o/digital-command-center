from sqlalchemy.orm import Session
from . import models, database

def seed_data():
    db = database.SessionLocal()
    
    # Check if data exists
    if db.query(models.LLMModel).first():
        print("Data already exists.")
        return

    initial_models = [
        {
            "name": "GPT-4o",
            "provider": "OpenAI",
            "context_window": "128k",
            "input_price": "$5.00",
            "output_price": "$15.00",
            "type": "Proprietary",
            "description": "Flagship multimodal model with high intelligence and speed.",
            "tags": "Multimodal,Reasoning,Coding"
        },
        {
            "name": "Claude 3.5 Sonnet",
            "provider": "Anthropic",
            "context_window": "200k",
            "input_price": "$3.00",
            "output_price": "$15.00",
            "type": "Proprietary",
            "description": "Balanced model excelling in coding, nuance, and safety.",
            "tags": "Coding,Writing,Vision"
        },
        {
            "name": "Llama 3.1 405B",
            "provider": "Meta",
            "context_window": "128k",
            "input_price": "Free (Open Weights)",
            "output_price": "Free (Open Weights)",
            "type": "Open Source",
            "description": "Largest open-weights model, rivaling top proprietary models.",
            "tags": "Open Source,Research,General"
        },
        {
            "name": "Gemini 1.5 Pro",
            "provider": "Google",
            "context_window": "2M",
            "input_price": "$3.50",
            "output_price": "$10.50",
            "type": "Proprietary",
            "description": "Massive context window for processing vast amounts of data.",
            "tags": "Long Context,Multimodal,Analysis"
        },
        {
            "name": "Mistral Large 2",
            "provider": "Mistral AI",
            "context_window": "128k",
            "input_price": "$2.00",
            "output_price": "$6.00",
            "type": "Proprietary",
            "description": "High performance European model with strong reasoning capabilities.",
            "tags": "Reasoning,Multilingual,Coding"
        },
        {
            "name": "Grok-2",
            "provider": "xAI",
            "context_window": "128k",
            "input_price": "$2.00",
            "output_price": "$10.00",
            "type": "Proprietary",
            "description": "Witty model with real-time access to X data.",
            "tags": "Real-time,Chat,Uncensored"
        }
    ]

    for model_data in initial_models:
        db_model = models.LLMModel(**model_data)
        db.add(db_model)
    
    db.commit()
    print("Database seeded successfully.")
    db.close()

if __name__ == "__main__":
    seed_data()
