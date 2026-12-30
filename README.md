[![Tejas Mane on a station platform at night, beside a train called the Tejas Express](./docs/home.jpg)](https://tejasmane.netlify.app/)

# Tejas Mane

DevOps engineer in Kolhapur, India. I build cloud infrastructure and CI/CD pipelines that ship software faster and break less. Open to remote work worldwide.

**[Portfolio](https://tejasmane.netlify.app/)** &nbsp;|&nbsp; **[Resume](src/assets/TejasManeResume.pdf)** &nbsp;|&nbsp; **[LinkedIn](https://www.linkedin.com/in/iamtejas23/)** &nbsp;|&nbsp; **[Medium](https://medium.com/@iamtejas23)** &nbsp;|&nbsp; **[Contact](https://tejasmane.netlify.app/contact/)**

## Pipelines I've built

| Project | Route | More |
| --- | --- | --- |
| **Terraform three-tier infrastructure**<br>Cut setup time by 40% | GitHub → Jenkins → Terraform → Load balancer → EC2 → RDS | [Code](https://github.com/iamtejas23/terraform-three-tier-architechture), [post](https://www.linkedin.com/posts/iamtejas23_devops-terraform-infrastructureascode-activity-7228700736308600832-z8TB) |
| **ArgoCD GitOps on AWS**<br>Continuous deployment to a kOps cluster | Git → Argo CD → Kubernetes → AWS | [Code](https://github.com/iamtejas23/argocd-project), [post](https://www.linkedin.com/posts/iamtejas23_gitops-argocd-kops-activity-7222513866822344705-8SO-) |
| **Netflix CI/CD pipeline**<br>Build, test and deploy for a Netflix-style app | GitHub → Maven → Jenkins → SonarQube → Ansible → Tomcat | [Post](https://www.linkedin.com/posts/iamtejas23_netflixtech-devops-cicd-activity-7214626995161210880-VJFQ) |
| **Docker CI/CD pipeline**<br>Automated image builds and deploys | GitHub → Jenkins → Docker → Docker Hub → Container | [Post](https://www.linkedin.com/posts/iamtejas23_devops-cicd-docker-activity-7217474136330162176-RbDP) |

I also build apps: an [Airbnb clone](https://github.com/iamtejas23/air-bnb-clone) in Next.js, a [Zomato clone](https://github.com/iamtejas23/react-zomato-clone) and the [RapidQuest dashboard](https://github.com/iamtejas23/rapidquest) in React, and the [Thunder security app](https://github.com/iamtejas23/thunder) in React Native.

## Tools I work with

<p>
  <img src="https://skillicons.dev/icons?i=aws,kubernetes,docker,terraform,jenkins,ansible,prometheus,grafana,linux,bash" alt="AWS, Kubernetes, Docker, Terraform, Jenkins, Ansible, Prometheus, Grafana, Linux and Bash" height="44" />
</p>
<p>
  <img src="https://skillicons.dev/icons?i=nodejs,python,postgres,mysql,mongodb,js,react,nextjs,vue" alt="Node.js, Python, PostgreSQL, MySQL, MongoDB, JavaScript, React, Next.js and Vue" height="44" />
</p>

## About this site

The Tejas Express is a real Indian train, so the site is a railway station at night and the train is a deployment pipeline. Its coaches are the stages: Source, Build, Provision, Deploy and Observe.

Worth trying:

- **Scroll the home page** and the train pulls out of the station.
- **Type `help` in the terminal.** `neofetch` works too, and `sudo` does not.
- **Press <kbd>Ctrl</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd>** to search the site.

It is a React single-page app with plain CSS. After each build, a script renders every page to static HTML with its own search metadata and generates the sitemap, so pages are readable before any JavaScript runs. Netlify deploys `main`.

### Run it

You need Node.js 22 and npm.

```bash
git clone https://github.com/iamtejas23/personal-portfolio.git
cd personal-portfolio
npm install
npm start
```

The site opens at `http://localhost:3000`. To run the production version in Docker instead:

```bash
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```

### Where things are

| Path | What it does |
| --- | --- |
| `src/pages`, `src/components` | Pages and interface |
| `src/seo/seoConfig.js` | Page titles, descriptions, structured data and the article list |
| `scripts/prerender-seo.js` | Turns each page into static HTML and writes the sitemap |
| `scripts/render-train.py` | Blender source for the 3D train |
| `scripts/share-image.html` | Source for the link preview picture |

## Say hello

Have a pipeline that needs to run on time? [Send me a message](https://tejasmane.netlify.app/contact/).
