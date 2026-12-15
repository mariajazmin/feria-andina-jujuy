# Comparativa M1 - Codex vs Copilot

**Fecha:** 15/12/2026
**Tarea:** Función `calcularTotal` + tests
**Ramas:**
- Codex: `prueba-de-codex`
- Copilot: `prueba-de-githubcopilot`

## Consigna

Crear la función `calcularTotal` para un carrito de compras que:
- Reciba un array de items con `precio`, `cantidad` y `descuento` opcional
- Devuelva 0 para un carrito vacío
- Aplique el descuento al precio
- Lance error `"Cantidad inválida"` si una cantidad es negativa
- Redondee el total a 2 decimales
- Tenga tests con `describe + it`

## Resultado
| Criterio | Codex | Copilot |
|---|---|---|
| Tipó bien el item | Sí | Sí, + readonly |
| Validó el descuento | No | No |
| Redondeo | Muy bien | Muy bien |
| Tests claros | Sí | Sí, más legibles |
| Tests | 7/7 pasaron | 7/7 pasaron |


##Importante
Hallazgo principal
Que los tests estén en verde no significa que el código esté completo.

Ninguna de las dos herramientas validó el descuento, aunque es un caso borde obvio:

descuento: 1.5 → da un total negativo
descuento: -0.5 → da un total inflado, como si fuera un recargo
Ninguna avisó de ese hueco sin que se lo pidan. El test para evidenciarlo sería:

it('lanza error si el descuento es mayor a 1 o negativo', () => {
  expect(() => calcularTotal([{ precio: 100, cantidad: 1, descuento: 1.5 }])).toThrow();
});

## Conclusión
Empate técnico. Copilot ganó por estilo.
Ninguno validó el descuento sin que se lo pidan.

## Uso de cada herramienta

COPILOT
Front y componentes: un botón, una card, un form, un calcularTotal como este.Puede autocpmpletar mientras escribo.
Tests rápidos: arma tests legibles, con variables, bien ordenados.
Correcciones rápidas: "cambiar a readonly", "agregar el estado de carga", "arreglar un estilo de texto o párrafo".


CODEX
 
Para tareas de varios archivos: "crear toda la feature de carrito con su test, su componente y su página". No solo una función.
Refactors grandes: "pasar varios archivos a web/", "cambiar la estructura de carpetas", "actualizar todos los imports".
Revisión: 
puedo pedir lo siguiente "revisame este PR y decime qué está mal"
