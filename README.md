# Context Refactor 🔧

Refactoring exercise: a deeply nested component tree converted from **Prop Drilling** to the **React Context API**. The app shows both the "before" and "after" versions side by side so the improvement is obvious.

## 🚀 Getting Started

Open the folder in Visual Studio Code and run:

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## 📂 Project Structure

```
context-refactor-app/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── src/
    ├── main.jsx                       # React entry point
    ├── App.jsx                        # Switches between Before / After / Side-by-Side
    ├── App.css
    ├── index.css
    ├── UserContext.jsx                # ⭐ Context + UserProvider
    ├── components-before/             # ❌ Before — Prop Drilling
    │   ├── Dashboard.jsx              #     receives user, passes down
    │   ├── Sidebar.jsx                #     receives user, passes down
    │   └── UserProfile.jsx            #     finally uses the prop
    └── components-after/              # ✅ After — Context API
        ├── Dashboard.jsx              #     no user prop
        ├── Sidebar.jsx                #     no user prop
        └── UserProfile.jsx            #     useContext directly
```

## ✅ Requirements Met

| Requirement | Implementation |
|-------------|----------------|
| Identify Prop Drilling pain points | `components-before/` shows the problem clearly with layer tags |
| `createContext()` | In `UserContext.jsx` |
| `UserProvider` component | Custom Provider with `useState` for name, email, themePreference |
| Provider wraps the app | `App.jsx` wraps the "after" tree with `<UserProvider>` |
| Remove user props in intermediate components | `Dashboard.jsx` and `Sidebar.jsx` in `components-after/` no longer receive or pass `user` |
| `useContext(UserContext)` | Used in `components-after/UserProfile.jsx` |
| Destructuring | `const { user, toggleTheme } = useContext(UserContext)` |
| Display name and email | Rendered in UserProfile (and bonus: role, theme preference) |

## 🧪 Test Cases

### ✅ Normal Cases
1. **View the "Before" tab** — see `user` being passed through Dashboard and Sidebar even though neither uses it
2. **View the "After" tab** — Dashboard and Sidebar have no `user` prop; UserProfile reads it directly from Context
3. **View "Side by Side"** — both trees render simultaneously with identical UserProfile output, proving functional equivalence

### 🔍 Edge Cases
1. **Update context state** — clicking "Toggle Theme Preference" updates `themePreference` in the Provider; UserProfile re-renders immediately without props changing
2. **Intermediate component re-renders** — Dashboard and Sidebar in the "after" version are not affected by user state changes because they don't subscribe to the Context
3. **Multiple consumers** — if more components needed the user data, they could call `useContext(UserContext)` without touching Dashboard or Sidebar

## 🎓 React Concepts Demonstrated

- **`createContext()`** — establishes a context object
- **Provider pattern** — `<UserContext.Provider value={...}>` makes data available to all descendants
- **`useContext(UserContext)`** — consumes the context in any function component
- **Destructuring** — `const { user } = useContext(UserContext)`
- **Custom Provider component** — encapsulates the state and toggle logic in `UserProvider`
- **Refactoring** — same UI, cleaner architecture, decoupled intermediate components

## 💡 Key Takeaway

In the "Before" version, **2 layers** of components (Dashboard, Sidebar) had to know about the `user` prop just to pass it along. In a real application, this might be 5 or 10 layers, making refactors painful — adding a new field to `user` would require touching every layer.

With Context, **only the components that use the data** import the Context. Intermediate components become pure layout, and the dependency graph becomes much cleaner.
