function getAll(keys) {
  const results = {}

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (keys.includes(key)) {
      results[key] = localStorage.getItem(key)
    }
  }

  return results
}
