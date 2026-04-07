import { useEffect, useState } from "react";

function App () {
  // 외부에서 데이터를 받아 화면에 출력해주는 프로그램
  // react  에서는 초기랜더링을 거치고 -> 데이터를 받아오고 => 데이터로 화면을 갱신

  // state 이 홤녀을 작성할 때
  const [loading, setLoading] = useState(true);   // 어떠한 목적의 state:
                                                                  // 데이털를 불러오는 중에는 true, 그렇지 않으면 false
  const [coins, setCoins] = useState  ([]);                          // 외부에서 받아오는데이터를 저장할목적의 state

  useEffect(() => {
    // 외부에서 데이터를 받아와서 coins에 저장하는 일
    // fetch는 외부에서 데이토를 받아오는 비동기 함수, 비동기 함수는. then과 .catch로 처리해야함
    //.then(함수) : fetch()가 완료되면 실행하는 함수를 적어줘야함  => 메소드 체인으로 여러개를 적어줄 수 있음.
    // .catch(함수) : fetch가 실패하면 실행하는 함수를 적어줘야함. => (보통적으로)한 번만 적을 수 있음.
    fetch("https://api.coinlore.net/api/tickers/")
      .then((response) => {return response.json()})     // 성공하면 데이터를 json 형식으로 가공
      .then((json) => {
        setCoins(json.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("데이터 로드 실패 :", error);
        setLoading(false);
      })
  }, []);      // 최초 앤더링이 끝난 이후 1회 무조건 실행됨
  return <div>
    <h1>The Coins! ({coins.length})</h1>
    <hr />
    {loading ? <strong>데이터를 불러오는 중입니다...</strong> : (<div>
      <select>
        {coins.map((value, index) =>{
          return <option key={index}>{value.name}({value.symbol})</option>
        })}
      </select>
    </div>)}
  </div>
}

export default App;