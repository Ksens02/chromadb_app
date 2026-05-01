from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from langchain_text_splitters import RecursiveCharacterTextSplitter


app = FastAPI()

@app.get("/chunk")
def chunk_length():

    with open("sample.txt") as f:
        text = f.read()

    # Split the document into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size = 200,
        chunk_overlap = 20
    )

    result = splitter.split_text(text)
    # Initialize a dictionary & list
    chunk_dict = {}
    chunk_list = []

   # Append the dictonary with each chunk & its size as a key-value pair
    for chunk in result:
        chunk_dict[chunk] = len(chunk)
    chunk_list.append(chunk_dict)  
    
    return chunk_list



app.mount("/", StaticFiles(directory="static", html=True), name="static")