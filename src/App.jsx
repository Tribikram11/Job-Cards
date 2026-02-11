
import Card from "./components/Card"



const App = () => {

  const companies = [
    {
      name: "Apple Inc.",
      ticker: "AAPL",
      industry: "Consumer Electronics",
      headquarters: "Cupertino, CA",
      notableProduct: "iPhone",
      founded: 1976
    },
    {
      name: "NVIDIA",
      ticker: "NVDA",
      industry: "Semiconductors",
      headquarters: "Santa Clara, CA",
      notableProduct: "H100 AI Chips",
      founded: 1993
    },
    {
      name: "Tesla, Inc.",
      ticker: "TSLA",
      industry: "Automotive & Energy",
      headquarters: "Austin, TX",
      notableProduct: "Model 3",
      founded: 2003
    },
    {
      name: "Microsoft",
      ticker: "MSFT",
      industry: "Software & Cloud",
      headquarters: "Redmond, WA",
      notableProduct: "Azure / Windows",
      founded: 1975
    },
    {
      name: "Alphabet Inc.",
      ticker: "GOOGL",
      industry: "Internet Services",
      headquarters: "Mountain View, CA",
      notableProduct: "Google Search",
      founded: 1998
    },
    {
      name: "Amazon",
      ticker: "AMZN",
      industry: "E-commerce & Cloud",
      headquarters: "Seattle, WA",
      notableProduct: "AWS",
      founded: 1994
    },
    {
      name: "ASML Holding",
      ticker: "ASML",
      industry: "Semiconductor Equipment",
      headquarters: "Veldhoven, Netherlands",
      notableProduct: "EUV Lithography Machines",
      founded: 1984
    },
    {
      name: "LVMH",
      ticker: "MC.PA",
      industry: "Luxury Goods",
      headquarters: "Paris, France",
      notableProduct: "Louis Vuitton",
      founded: 1987
    },
    {
      name: "Toyota Motor Corp",
      ticker: "TM",
      industry: "Automotive",
      headquarters: "Toyota City, Japan",
      notableProduct: "Corolla / Prius",
      founded: 1937
    },
    {
      name: "SpaceX",
      ticker: "PRIVATE",
      industry: "Aerospace",
      headquarters: "Hawthorne, CA",
      notableProduct: "Starship",
      founded: 2002
    }
  ];
  // console.log(companies.name)
  return (
    <div className="parent">
      {companies.map(function (element, index) {

        return <div key={index}>
                <Card  companyName={element.name} />
              </div>
      })}

    </div>
  )
}

export default App