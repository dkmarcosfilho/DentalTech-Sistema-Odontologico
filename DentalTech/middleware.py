from django.http import JsonResponse


class AjaxMiddleware:
    """Adapta a resposta dos POSTs feitos via fetch (static/DentalTech/ajax.js).

    - redirect (deu certo)       -> 200 com {"redirect": url}
    - formulário exibido de novo -> 400 (há erros de validação)
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        if request.method != "POST" or request.headers.get("x-requested-with") != "XMLHttpRequest":
            return response
        if response.status_code == 302:
            return JsonResponse({"redirect": response["Location"]})
        if response.status_code == 200:
            response.status_code = 400
        return response
