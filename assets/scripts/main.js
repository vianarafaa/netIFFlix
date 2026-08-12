$(document).ready(function () {
    $('.carrossel-container').each(function () {
        const container = $(this)
        const carrossel = container.find('.carrossel')
        const anterior = container.find('.anterior')
        const proximo = container.find('.proximo')

        let indice = 0

        const itens = carrossel.find('.carrossel__item')

        function irParaItem(indice) {
            const item = itens.eq(indice)

            carrossel.animate(
                {
                    scrollLeft: item[0].offsetLeft,
                },
                500,
            )
        }

        proximo.on('click', function () {
            indice++

            if (indice >= itens.length) {
                indice = 0
            }

            irParaItem(indice)
        })

        anterior.on('click', function () {
            indice--

            if (indice < 0) {
                indice = itens.length - 1
            }

            irParaItem(indice)
        })

        // Autoplay apenas para Destaques
        if (carrossel.hasClass('destaques')) {
            setInterval(function () {
                indice++

                if (indice >= itens.length) {
                    indice = 0
                }

                irParaItem(indice)
            }, 5000)
        }
    })
})
