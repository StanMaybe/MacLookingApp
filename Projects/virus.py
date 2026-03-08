import os
import platform
import webbrowser
from tkinter import Tk, messagebox
anwser = messagebox.askyesno("Virus - Takismyname", "Are you sure u wanna run?")
if not anwser:
    exit()
if os.name == "nt":
    try:
        os.system("taskkill /f /im msedge.exe")
        os.system("taskkill /f /im firefox.exe")
        os.system("taskkill /f /im chrome.exe")
    except Exception as e:
        print(e)
if os.name == "linux":
    root = Tk()
    messagebox.showwarning("Warning", "Linux is not supported")
    