import os
from rembg import remove
from PIL import Image

def remove_background(input_path, output_path):
    print(f"Processing {input_path}...")
    with open(input_path, 'rb') as i:
        with open(output_path, 'wb') as o:
            input_data = i.read()
            output_data = remove(input_data)
            o.write(output_data)
    print(f"Saved to {output_path}")

input_dir = r"c:\Users\Praveen\10000$ design\app\public\cans"
for filename in ["mango.png", "berry.png", "citrus.png", "mint.png"]:
    input_path = os.path.join(input_dir, filename)
    output_path = os.path.join(input_dir, "temp_" + filename)
    if os.path.exists(input_path):
        remove_background(input_path, output_path)
        os.replace(output_path, input_path)
