// Color picker functionality
function initColorPickers() {
  const colorInputs = [
    {
      colorId: "primary-color",
      hexId: "primary-hex",
      cssVar: "--primary-color",
    },
    {
      colorId: "secondary-color",
      hexId: "secondary-hex",
      cssVar: "--secondary-color",
    },
    {
      colorId: "section-bg-color",
      hexId: "section-bg-hex",
      cssVar: "--section-bg-color",
    },
    {
      colorId: "section-bg-2-color",
      hexId: "section-bg-2-hex",
      cssVar: "--section-bg-2-color",
    },
    // {
    //   colorId: "main-text-color",
    //   hexId: "main-text-hex",
    //   cssVar: "--main-text-color",
    // },
    {
      colorId: "highlight-color",
      hexId: "highlight-hex",
      cssVar: "--highlight-text-color",
    },
  ];

  colorInputs.forEach(({ colorId, hexId, cssVar }) => {
    const colorInput = document.getElementById(colorId);
    const hexInput = document.getElementById(hexId);

    // Update CSS variable when color picker changes
    colorInput.addEventListener("input", (e) => {
      const color = e.target.value;
      hexInput.value = color;
      document.documentElement.style.setProperty(cssVar, color);
    });

    // Update color picker when hex input changes
    hexInput.addEventListener("input", (e) => {
      const color = e.target.value;
      if (isValidHex(color)) {
        colorInput.value = color;
        document.documentElement.style.setProperty(cssVar, color);
      }
    });
  });
}

// Validate hex color
function isValidHex(hex) {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
}

// Copy individual color
function copyColor(hexInputId) {
  const hexInput = document.getElementById(hexInputId);
  navigator.clipboard.writeText(hexInput.value).then(() => {
    showToast(`Copied ${hexInput.value} to clipboard!`);
  });
}

// Copy all colors
function copyAllColors() {
  const colors = {
    "Header / Footer BG": document.getElementById("primary-hex").value,
    "CTA Button BG": document.getElementById("secondary-hex").value,
    "Section BG 1": document.getElementById("section-bg-hex").value,
    "Alt Section BG": document.getElementById("section-bg-2-hex").value,
    // "Main Text Color": document.getElementById("main-text-hex").value,
    "Highlight Text Color": document.getElementById("highlight-hex").value,
  };

  let colorText = "Website Color Scheme:\n\n";
  for (const [name, hex] of Object.entries(colors)) {
    colorText += `${name}: ${hex}\n`;
  }

  navigator.clipboard.writeText(colorText).then(() => {
    showToast("All colors copied to clipboard!");
  });
}

// Show toast notification
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

// Toggle functionality for collapsible color picker
function toggleColorPicker() {
  const menu = document.getElementById("colorPickerMenu");
  menu.classList.toggle("collapsed");
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", initColorPickers);
