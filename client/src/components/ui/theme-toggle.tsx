import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full w-10 h-10 transition-all duration-300"
      >
        <span className="sr-only">Toggle theme</span>
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="rounded-full w-10 h-10 transition-all duration-300 hover:bg-accent hover:text-accent-foreground"
      data-testid="button-theme-toggle"
    >
      {theme === 'light' ? (
        <Sun className="h-[1.2rem] w-[1.2rem] text-primary transition-all" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem] text-primary transition-all" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
