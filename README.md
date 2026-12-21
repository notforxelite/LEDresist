# LEDRESIST

a simple website to calculate you leds resistor value quickly. so you don't burn them

# Features

1. compatible with any screen size 
2.full black theme
3. supply voltage input, to match your supply voltage
4. led voltage input, to input your led voltage.
5. led current input, to input your led current rating
6. get ohms value right bellow the inputs
7. default led voltage is 2v
8. default led current is 15mA
9. default supply voltage is 5v
10. used em instead of normal px so it works with any display size

# setup

1. Clone the repo:

```bash
git clone https://github.com/notforxelite/LEDresist.git
cd LEDresist
```

2. Open `index.html` in your browser.

If you want to run it on a local server instead (I do this in Termux):

```bash
python -m http.server 8000
```

Then open `localhost:8000` in your browser.

# My Idea

I work way too much worth leds, so instead of burning them i can use this site to get the perfect resistor value. 

# How it works

there are three boxes the user must fill. led voltage, led current and supply voltage. the addEventListener watchs every change in boxes. when the boxes get numbers, i use the ohms law(v=I*r) , so r = (supply voltage - led voltage)/current. then an extra /1000 so i get values in mA not A.

# AI Usage

one time in js, to find that I had written "addeventListener" not "addEventListener".

# Struggles

I don't have pc so i work from termux with wakatime, and to test i use python 3 server at local host 8000. but bcz i have a low end device termux kept getting killed even when wake lock was on. that made testing harder.

# Demo

Live demo: https://notforxelite.github.io/LEDresist/

# Images

![LEDresist with the default values](ss1.png)

![LEDresist with other values](ss.png)

# Thank you

so, you're the one review my project. thanks. keep it up ;)
