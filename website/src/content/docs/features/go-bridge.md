---
title: Go services in Vue
description: Call Go methods from Vue through generated TypeScript bindings.
sidebar:
  order: 1
---

Write a public Go method, and Wails generates the TypeScript client that calls it. The **Starter** tab shows this with a greeting.

![Starter tab showing a greeting returned by the Go service](../../../assets/screenshots/starter.jpg)

```go
func (s *GreetService) Greet(name string) (string, error) {
	name = strings.TrimSpace(name)
	if name == "" {
		return "", errors.New("please enter a name")
	}

	return fmt.Sprintf("Hello, %s! Wails v3 is connected to Vue.", name), nil
}
```

In TypeScript, the method returns a promise. A Go error rejects it.

- [Add your own method](/wails-template-vue-tailwind/guides/development/#extend-the-app)
- [Trace the request from Vue to Go](/wails-template-vue-tailwind/guides/architecture/#trace-a-greeting)
