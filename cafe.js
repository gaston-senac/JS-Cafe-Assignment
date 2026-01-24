// -- JAVASCRIPT CAFE! -- //

//Products
let products = {

  whiteCoffee: {
    stock: 4,
    price: 4,
    wholesaleCost: 2
  },
  blackCoffee: {
    stock: 7,
    price: 3.5,
    wholesaleCost: 1.5
  },
  muffin: {
    stock: 5,
    price: 8.5,
    wholesaleCost: 4
  },
  eggs: {
    stock: 1,
    price: 12.5,
    wholesaleCost: 8
  }
}


function displayProducts() {
  document.getElementById('whiteCoffee').innerHTML = 'White Coffee: ' + products.whiteCoffee.stock
  document.getElementById('blackCoffee').innerHTML = 'Black Coffee: ' + products.blackCoffee.stock
  document.getElementById('muffin').innerHTML = 'Muffin: ' + products.muffin.stock
  document.getElementById('eggs').innerHTML = 'Eggs: ' + products.eggs.stock
  if (products.whiteCoffee.stock === 0) { document.getElementById('whiteCoffee').style.color = 'red' } else { document.getElementById('whiteCoffee').style.color = 'black' }
  if (products.blackCoffee.stock === 0) { document.getElementById('blackCoffee').style.color = 'red' } else { document.getElementById('blackCoffee').style.color = 'black' }
  if (products.muffin.stock === 0) { document.getElementById('muffin').style.color = 'red' } else { document.getElementById('muffin').style.color = 'black' }
  if (products.eggs.stock === 0) { document.getElementById('eggs').style.color = 'red' } else { document.getElementById('eggs').style.color = 'black' }
}



// Customers
let customer = {
  order: []
}
let customer_cash = ''
let minOrderSize = 1
let maxOrderSize = 5
let customer_ordered_eggs = false

function generateCustomerOrder() {
  // get a random size for the order in a range, 1-5
  // make a new array of the things they are ordering
  // assign the new order to the customer object
  // display

  let orderSize = getRandomInt(minOrderSize, maxOrderSize)
  let newOrder = []
  let productNames = Object.keys(products)

  for (let i = 0; i < orderSize; i++) {
    let productName = productNames[getRandomInt(0, (productNames.length - 1))]
    newOrder.push(productName)
    // console.log(productName)
  }
  customer.order = newOrder
  customer_cash = getRandomInt(12, 30)

  //I want a feature where if customers order eggs, they have to specify how they want them cooked: scrambled, fried, poached, etc- and then they must be given the correct kind of eggs.
  if (customer.order.includes('eggs')) {
    // show egg types
    customer_ordered_eggs = true
    document.getElementById('typeOfEggs').style.display = 'block'
  } else {
    // hide egg types
    customer_ordered_eggs = false
    document.getElementById('typeOfEggs').style.display = 'none'
  }
  displayCustomerOrder()
  displayCustomersCash()
  console.log('Customer order: ' + customer.order.join(', '))
  console.log('Customer ordered eggs: ' + customer_ordered_eggs)
  playCafeAmbience() // because Chrome will not autoplay audio without user interaction
}

function displayCustomerOrder() {
  document.getElementById('customerOrder').innerHTML = "Customer's order: " + customer.order.join(', ')
}


// Transactions
let cash = 0

function displayCash() {
  document.getElementById('cash').innerHTML = 'Cash: $' + cash
}


function displayCustomersCash() {
  document.getElementById('customersCash').innerHTML = "Customer's cash: $" + customer_cash
}


function fillOrder() {
  // make a avariable to keep track of our sale total
  // loop through the customer order array
  // if we have their product in stock, sell it to them, and keep track of the sale
  // if we don't have it, alert we're out of this product 
  // add the sale total to our Cash
  // clear the customer order
  // display the new totals + other things
  
  let saleTotal = 0
  let leave_without_paying = false
  let eggs_cooked = ''
  let order_cancelled = false

  // get the sale total and check if the customer has enough money to pay before proceeding
  for (let i = 0; i < customer.order.length; i++) {
    let productName = customer.order[i]
    if (products[productName].stock > 0 ) {
      saleTotal += products[productName].price
    }
  }
  console.log('Pre-sale total: $' + saleTotal)

  if (customer_cash >= saleTotal) {
    for (let i = 0; i < customer.order.length; i++) {
      let productName = customer.order[i]
      if (products[productName].stock > 0 ) {
        console.log('Product is in stock: ' + productName)

        // check if eggs were ordered and get cooking style
        if (customer_ordered_eggs && productName === 'eggs') {
          eggs_cooked = document.querySelector('input[name=eggType]:checked').value
          alert('Customer ordered eggs cooked: ' + eggs_cooked)
          console.log('Eggs cooked: ' + eggs_cooked)
        }
        products[productName].stock--
      } else {
        console.log('Product is OUT OF STOCK: ' + productName)
        alert("I'm sorry, we're out of " + productName)
        // I want a feature where if you are out of one item in the customers order, they leave without paying!
        leave_without_paying = true
      }
    }
    if (leave_without_paying) {
      alert("The customer is leaving without paying as we were out of an item in their order!")
      saleTotal = 0
    }
    console.log('Final Sale Total: $' + saleTotal)
    cash += saleTotal
  } else {
    alert("We cannot sell to this customer as they don't have enough money to pay!")
    saleTotal = 0
    order_cancelled = true
  }

  // I want a history feature, where I can look back at the previous transactions.
  if (order_cancelled) {
    document.getElementById('transactionHistory').innerHTML += 'Order Cancelled! (customer did not have enough cash)<br>'
  } else if (leave_without_paying) {
    document.getElementById('transactionHistory').innerHTML += 'Out of stock (customer left without paying) | Customer Order: ' + customer.order.join(', ') + '<br>'
  } else {
    if (eggs_cooked) {
      document.getElementById('transactionHistory').innerHTML += 'Sale Total: $' + saleTotal + ' | Customer Order: ' + customer.order.join(', ') + ' (eggs cooked: ' + eggs_cooked + ')<br>'
    } else {
      document.getElementById('transactionHistory').innerHTML += 'Sale Total: $' + saleTotal + ' | Customer Order: ' + customer.order.join(', ') + '<br>'
    }
  }
  
  // reset variables
  customer.order = []
  leave_without_paying = false
  customer_ordered_eggs = false
  customer_cash = ''
  order_cancelled = false

  // display updates
  displayProducts()
  displayCustomerOrder()
  document.getElementById('typeOfEggs').style.display = 'none'
  displayCustomersCash()
  displayCash()
}


// Utilities
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// console.log(getRandomInt(3, 123))


// Restock
function restock(productName) {
  // Restocking product
  console.log('Restocking: ' + productName)
  
  // Substracting the money from our cash
  let substractAmount = products[productName].wholesaleCost
  console.log('Substracting $' + substractAmount)
  if (substractAmount <= cash) {
    products[productName].stock++
    displayProducts()
    cash = cash - substractAmount
    displayCash()
  } else {
    alert("We don't have enough cash to restock " + productName + "!")
  }
}

// // document.getElementById('wcrestock').onclick = restock
// // document.getElementById('wcrestock').onclick = restock(whiteCoffee)
document.getElementById('wcrestock').addEventListener('click', function() {restock('whiteCoffee')})
document.getElementById('bcrestock').addEventListener('click', function() {restock('blackCoffee')})
document.getElementById('mrestock').addEventListener('click', function() {restock('muffin')})
document.getElementById('erestock').addEventListener('click', function() {restock('eggs')})


// Refund
document.getElementById('refund_button').onclick = function() {
  let refund_amount = parseFloat(document.getElementById('refund_amount').value)
  if (isNaN(refund_amount) || refund_amount <= 0) {
    alert('Please enter a valid refund amount greater than 0.')
    return
  }
  cash -= refund_amount
  displayCash()
  console.log('Refunded amount: $-' + refund_amount)
  document.getElementById('transactionHistory').innerHTML += 'Customer refunded! $-' + refund_amount + '<br>'
  showWarging()
  document.getElementById('refund_amount').value = ''
}

function showWarging() {
  document.getElementById('warning').style.display = 'block'
  setTimeout(function() {
    document.getElementById('warning').style.display = 'none'
  }, 3000)
}


// I want ambient busy cafe background sounds to play while you're on the webpage.
function playCafeAmbience() {
  let cafeAudio = new Audio('cafe-ambient-sound.mp3')
  cafeAudio.loop = true
  cafeAudio.volume = 0.6
  cafeAudio.play()
}


// Main
// playCafeAmbience()
displayProducts()
displayCash()
// generateCustomerOrder()
// displayCustomersCash()
document.getElementById('customerButton').onclick = generateCustomerOrder
// document.getElementById('orderEggsType').onclick = function() {
//   let eggType = document.getElementById('eggType').value
//   alert('Customer ordered eggs cooked: ' + eggType)
// }
document.getElementById('fillOrder').onclick = fillOrder
console.log(customer.order)