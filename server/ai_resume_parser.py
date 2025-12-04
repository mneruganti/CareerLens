from google import genai
from google.genai import types
import re

def resumeParser(filename) :

    client = genai.Client(api_key="AIzaSyCUZVOfBZHKsKwIWFUZa3yiQCG88W_XKTI")
    resumeInformation = client.files.upload(filename)

    prompt = (
        "parse through this file I will provide and give me back the users name and email"
        "Return the information in this format without adding ANY additional text"
        "Name:<Full Name>,Email:<Email Address>,Phone:<Phone Number>"
        "If you aren't able to grab all of the information, return this"
        "None"
    )

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=[prompt, resumeInformation]
    )

    