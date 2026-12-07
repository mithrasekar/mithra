// Validates req.body / req.query / req.params against a Zod schema.
// Usage in a route.js: router.post('/', validate({ body: createSchema }), createHandler)
export function validate(schemas) {
  return (req, res, next) => {
    for (const part of ['body', 'query', 'params']) {
      if (!schemas[part]) continue
      const result = schemas[part].safeParse(req[part])
      if (!result.success) {
        return res.status(400).json({ message: 'Validation failed', errors: result.error.issues })
      }
      if (part === 'body') req.body = result.data
      else req.validated = { ...req.validated, [part]: result.data }
    }
    next()
  }
}
