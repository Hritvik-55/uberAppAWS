When the sentence says... Use Example from your code
"change the value" map map(r => r.accessToken)
"also do something on the side" tap tap(r => this.setToken(...))
"then start another request, using the result" switchMap switchMap(newToken => next(...))
"if it fails" catchError catchError(err => ...)
"pass the error on" throwError throwError(() => err)
